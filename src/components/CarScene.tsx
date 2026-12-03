"use client";

import { ContactShadows, Environment, Lightformer, OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Component, Suspense, useEffect, useMemo, useRef, type ReactNode } from "react";
import { Box3, ExtrudeGeometry, Shape, Vector3, type Mesh, type MeshStandardMaterial, type Object3D } from "three";

export type ZoomAction = { seq: number; delta: number }; // delta: -1 zoom in, +1 zoom out, 0 reset
export type SceneProps = {
  color: string;
  modelUrl?: string | null;
  autoRotate?: boolean;
  active?: boolean;
  zoomAction?: ZoomAction | null;
  onCapture?: (canvas: HTMLCanvasElement) => void;
};

// A missing or broken model file falls back to the procedural car instead of crashing the page.
class ModelBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

// Ignore stray shadow/ground/helper/camera meshes when measuring the car's real wheels & body bounds.
const IGNORE_BOUNDS_NAME = /(^|[_\s.-])(shadow|ground|floor|stage|backdrop|plane|camera|light|lamp_helper|dummy|helper|empty|origin)([_\s.-]|$)/i;
const PAINT_NAME = /paint|carp|car_?body|body_?color|pintura|lack|lacquer|carrosserie|carroceria|^body$|^main$|primary_?color|exterior_?body|clearcoat/i;
const NOT_PAINT_NAME = /black|interior|inner|int_|glass|window|windshield|plastic|wheel|rim|tire|tyre|caliper|chrom|trim|leather|fabric|light|lamp|mirror|engine|disc|disk|brake|break|grille|grill|carbon|seat|dash|plate|badge|logo|emblem|exhaust|under|rubber|carpet|speaker|pedal|airbag|belt|shadow|ground|floor|plane/i;

// Compute tight world-space vertex bounds with outlier rejection so stray underground vertices
// (which otherwise make cars like Maybach float in mid-air) or rotated AABBs never corrupt height/grounding.
function computeTightBox(root: Object3D): Box3 {
  root.updateMatrixWorld(true);
  const box = new Box3();
  const v = new Vector3();
  const ys: number[] = [];
  root.traverse((o) => {
    const mesh = o as Mesh;
    if (!mesh.isMesh || !mesh.geometry || !mesh.visible) return;
    if (IGNORE_BOUNDS_NAME.test(mesh.name || "")) return;
    const pos = mesh.geometry.attributes?.position;
    if (!pos || pos.count === 0) return;
    const m = mesh.matrixWorld;
    const step = pos.count > 24000 ? Math.floor(pos.count / 12000) : 1;
    for (let i = 0; i < pos.count; i += step) {
      v.fromBufferAttribute(pos, i).applyMatrix4(m);
      if (!Number.isFinite(v.x) || !Number.isFinite(v.y) || !Number.isFinite(v.z)) continue;
      box.expandByPoint(v);
      if (ys.length < 40000) ys.push(v.y);
    }
  });
  if (box.isEmpty()) return new Box3().setFromObject(root);
  // Reject underground / sky-high outlier vertices so tires always touch y = 0.
  if (ys.length >= 200) {
    ys.sort((a, b) => a - b);
    const yLow = ys[Math.floor(ys.length * 0.005)];
    const yHigh = ys[Math.floor(ys.length * 0.995)];
    const coreH = Math.max(yHigh - yLow, 1e-4);
    if (yLow - box.min.y > coreH * 0.12) box.min.y = yLow;
    if (box.max.y - yHigh > coreH * 0.25) box.max.y = yHigh;
  }
  return box;
}

// Identify paintable body materials: explicit "paint" tag first, then common body-paint names (e.g. CarP, Body),
// and finally the largest non-excluded exterior mesh material so every car's color swatches work.
function collectPaintMaterialSet(root: Object3D): Set<MeshStandardMaterial> {
  const explicit = new Set<MeshStandardMaterial>();
  const named = new Set<MeshStandardMaterial>();
  const vertWeight = new Map<MeshStandardMaterial, number>();

  root.traverse((o) => {
    const mesh = o as Mesh;
    if (!mesh.isMesh || !mesh.material) return;
    const count = mesh.geometry?.attributes?.position?.count ?? 1;
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const raw of mats) {
      const m = raw as MeshStandardMaterial;
      if (!m || !("color" in m)) continue;
      const n = (m.name || "").toLowerCase();
      if (n.includes("paint")) explicit.add(m);
      else if (PAINT_NAME.test(n) && !NOT_PAINT_NAME.test(n)) named.add(m);
      if (!NOT_PAINT_NAME.test(n) && !(m.transparent && m.opacity < 0.85)) {
        vertWeight.set(m, (vertWeight.get(m) ?? 0) + count);
      }
    }
  });

  if (explicit.size > 0) return explicit;
  if (named.size > 0) return named;
  // Fallback: pick the material covering the largest exterior geometry (body shell)
  let best: MeshStandardMaterial | null = null;
  let bestW = 0;
  for (const [m, w] of vertWeight) {
    if (w > bestW) { bestW = w; best = m; }
  }
  return best ? new Set([best]) : new Set();
}

// GLB convention: paintable materials have "paint" in their name.
function GltfCar({ url, color }: { url: string; color: string }) {
  const { scene } = useGLTF(url, "/draco/"); // self-hosted decoder (public/draco), no CDN dependency
  // Clone the cached GLTF scene per viewer: in Three.js an Object3D can only have one parent,
  // so mounting the raw singleton in both Hero and ModelCarousel (or across route transitions)
  // steals the car out of the first Canvas.
  const { model, paintMats } = useMemo(() => {
    const root = scene.clone(true);
    root.position.set(0, 0, 0);
    root.rotation.set(0, 0, 0);
    root.scale.setScalar(1);
    let box = computeTightBox(root);
    let size = box.getSize(new Vector3());
    // True Z-up / vertical exports: height (Y) is never a car's longest side, so lay it flat.
    if (size.y > Math.max(size.x, size.z)) {
      if (size.z <= size.x) root.rotation.x = -Math.PI / 2;
      else root.rotation.z = Math.PI / 2;
      box = computeTightBox(root);
      size = box.getSize(new Vector3());
    }
    const s = 4.4 / (Math.max(size.x, size.z) || 1);
    const c = box.getCenter(new Vector3());
    root.scale.setScalar(s);
    root.position.set(-c.x * s, -box.min.y * s, -c.z * s);
    // Identify and clone paint materials so each viewer has independent paint color state.
    const targets = collectPaintMaterialSet(root);
    const clonedMap = new Map<MeshStandardMaterial, MeshStandardMaterial>();
    const clonedList: MeshStandardMaterial[] = [];
    const clonePaint = (raw: MeshStandardMaterial) => {
      if (!targets.has(raw)) return raw;
      let cl = clonedMap.get(raw);
      if (!cl) {
        cl = raw.clone();
        clonedMap.set(raw, cl);
        clonedList.push(cl);
      }
      return cl;
    };
    root.traverse((o) => {
      const mesh = o as Mesh;
      if (!mesh.isMesh || !mesh.material) return;
      if (Array.isArray(mesh.material)) {
        mesh.material = mesh.material.map((m) => clonePaint(m as MeshStandardMaterial));
      } else {
        mesh.material = clonePaint(mesh.material as MeshStandardMaterial);
      }
    });
    return { model: root, paintMats: clonedList };
  }, [scene]);

  useEffect(() => {
    for (const m of paintMats) {
      m.color.set(color);
      m.needsUpdate = true;
    }
  }, [paintMats, color]);

  useEffect(() => {
    return () => {
      for (const m of paintMats) m.dispose();
    };
  }, [paintMats]);

  return <primitive object={model} dispose={null} />;
}

// Side profile of a generic coupe, extruded to 3D. Fallback so every listing renders without a model file.
function extrude(points: (s: Shape) => void, depth: number, bevel: number) {
  const s = new Shape();
  points(s);
  const g = new ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 6, curveSegments: 24 });
  return g.translate(0, 0, -depth / 2);
}

function ProceduralCar({ color }: { color: string }) {
  const [body, glass] = useMemo(() => [
    extrude((s) => {
      s.moveTo(-2.1, 0.3); s.lineTo(-2.12, 0.72); s.quadraticCurveTo(-2.05, 0.92, -1.7, 0.96);
      s.lineTo(-1.25, 1.0); s.quadraticCurveTo(-0.85, 1.48, -0.25, 1.52); s.lineTo(0.45, 1.52);
      s.quadraticCurveTo(0.9, 1.48, 1.35, 1.02); s.lineTo(1.95, 0.9); s.quadraticCurveTo(2.2, 0.84, 2.18, 0.55);
      s.lineTo(2.1, 0.3); s.closePath();
    }, 1.5, 0.1),
    extrude((s) => {
      s.moveTo(-1.12, 1.03); s.quadraticCurveTo(-0.8, 1.42, -0.25, 1.45); s.lineTo(0.42, 1.45);
      s.quadraticCurveTo(0.85, 1.42, 1.22, 1.05); s.closePath();
    }, 1.74, 0.04), // wider than body (1.5 + 2×0.1 bevel) so glass sits proud of the paint
  ], []);
  const wheels: [number, number][] = [[1.32, 0.82], [1.32, -0.82], [-1.3, 0.82], [-1.3, -0.82]];
  return (
    <group position={[0, 0.05, 0]}>
      <mesh geometry={body} castShadow>
        <meshPhysicalMaterial color={color} metalness={0.7} roughness={0.25} clearcoat={1} clearcoatRoughness={0.08} />
      </mesh>
      <mesh geometry={glass}>
        <meshPhysicalMaterial color="#0b0d12" metalness={0.9} roughness={0.05} clearcoat={1} />
      </mesh>
      {[0.55, -0.55].map((z) => (
        <group key={z}>
          <mesh position={[2.2, 0.68, z]}><boxGeometry args={[0.06, 0.08, 0.42]} /><meshStandardMaterial emissive="#fff3d6" emissiveIntensity={3} color="#fff" /></mesh>
          <mesh position={[-2.2, 0.74, z]}><boxGeometry args={[0.06, 0.07, 0.48]} /><meshStandardMaterial emissive="#ff2a1a" emissiveIntensity={2.5} color="#600" /></mesh>
        </group>
      ))}
      {wheels.map(([x, z]) => (
        <group key={`${x}${z}`} position={[x, 0.36, z]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh castShadow><cylinderGeometry args={[0.36, 0.36, 0.26, 40]} /><meshStandardMaterial color="#111" roughness={0.9} /></mesh>
          <mesh position={[0, z > 0 ? 0.135 : -0.135, 0]}><cylinderGeometry args={[0.24, 0.24, 0.02, 40]} /><meshStandardMaterial color="#c9ccd1" metalness={1} roughness={0.25} /></mesh>
        </group>
      ))}
    </group>
  );
}

// Portrait canvases (phones) need the camera further back or the car is cropped left/right.
function FitCamera({ zoomAction }: { zoomAction?: ZoomAction | null }) {
  const { camera, size } = useThree();
  const baseDist = size.width / size.height < 1 ? 11 : 7.5;
  useEffect(() => {
    camera.position.setLength(baseDist);
  }, [camera, baseDist]);
  useEffect(() => {
    if (!zoomAction) return;
    if (zoomAction.delta === 0) {
      camera.position.setLength(baseDist);
      return;
    }
    const cur = camera.position.length();
    const factor = zoomAction.delta < 0 ? 0.8 : 1.25;
    const next = Math.min(12, Math.max(2.6, cur * factor));
    camera.position.setLength(next);
  }, [camera, zoomAction, baseDist]);
  return null;
}

// Mounted inside the same Suspense as the car, so it only runs once the model has loaded;
// waits a few frames for shadows/environment, then hands the canvas over (used by /dev/thumbs).
function Capture({ onCapture }: { onCapture: (c: HTMLCanvasElement) => void }) {
  const { gl } = useThree();
  const frames = useRef(0);
  useFrame(() => { if (++frames.current === 10) onCapture(gl.domElement); });
  return null;
}

export default function CarScene({ color, modelUrl, autoRotate = true, active = true, zoomAction, onCapture }: SceneProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      frameloop={active || onCapture ? "always" : "never"}
      camera={{ position: [5, 2.5, 5], fov: 40 }}
      aria-label="Mô hình xe 3D"
      gl={{ preserveDrawingBuffer: !!onCapture, powerPreference: "high-performance" }}
    >
      <FitCamera zoomAction={zoomAction} />
      {/* Studio reflections built in-scene (no HDR download) so metallic paint is not black. */}
      <Environment resolution={128}>
        <Lightformer intensity={2} position={[0, 5, 0]} scale={[10, 10, 1]} rotation-x={Math.PI / 2} />
        <Lightformer intensity={1.5} position={[-6, 2, 0]} scale={[10, 2, 1]} rotation-y={Math.PI / 2} />
        <Lightformer intensity={1.5} position={[6, 2, 0]} scale={[10, 2, 1]} rotation-y={-Math.PI / 2} />
        <Lightformer intensity={1} position={[0, 2, -6]} scale={[10, 2, 1]} />
      </Environment>
      <hemisphereLight args={["#ffffff", "#30343a", 0.8]} />
      <directionalLight position={[5, 8, 5]} intensity={2} castShadow />
      <directionalLight position={[-6, 4, -4]} intensity={0.6} />
      <Suspense fallback={null}>
        {modelUrl ? (
          <ModelBoundary key={modelUrl} fallback={<ProceduralCar color={color} />}>
            <GltfCar url={modelUrl} color={color} />
          </ModelBoundary>
        ) : <ProceduralCar color={color} />}
        {/* Bake contact shadows once after the model mounts instead of re-rendering 60 times/sec. */}
        <ContactShadows key={`shadow-${modelUrl ?? "proc"}`} position={[0, 0, 0]} opacity={0.6} scale={12} blur={2.5} far={4} resolution={256} frames={1} />
        {onCapture && <Capture onCapture={onCapture} />}
      </Suspense>
      {/* Mouse wheel & two-finger pinch zoom enabled; .viewer carries data-lenis-prevent so zoom stays inside the 3D canvas. */}
      <OrbitControls autoRotate={autoRotate && active} autoRotateSpeed={0.8} enablePan={false} enableZoom
        enableDamping dampingFactor={0.08} zoomSpeed={0.85} minDistance={2.6} maxDistance={12} maxPolarAngle={Math.PI / 2.1} />
    </Canvas>
  );
}

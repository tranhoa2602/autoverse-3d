"use client";

import { ContactShadows, Environment, Lightformer, OrbitControls, PerformanceMonitor, useGLTF } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Component, Suspense, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { AdditiveBlending, type DirectionalLight, type HemisphereLight, Box3, CanvasTexture, ExtrudeGeometry, MathUtils, Shape, Vector3, type Group, type Mesh, type MeshStandardMaterial, type Object3D, type SpriteMaterial } from "three";

export type ZoomAction = { seq: number; delta: number }; // delta: -1 zoom in, +1 zoom out, 0 reset
export type SceneProps = {
  color: string;
  modelUrl?: string | null;
  autoRotate?: boolean;
  active?: boolean;
  zoomAction?: ZoomAction | null;
  onCapture?: (canvas: HTMLCanvasElement) => void;
  /** Target yaw in radians, written from outside (scroll); the car eases toward it each frame. */
  spin?: RefObject<number>;
  /** "rotate" drops wheel/pinch zoom so page scroll passes through; "none" also frees touch drags. */
  controls?: "full" | "rotate" | "none";
  /** Bump to capture again (frame-sequence export); spin snaps instead of easing while capturing. */
  captureSeq?: number;
  /** Called once the model has mounted (lets a poster image stay up until then). */
  onReady?: () => void;
  /** Headlamp brightness 0..1 written from outside (scroll); the model's lamp materials glow with it. */
  lights?: RefObject<number>;
  /** "front": turn the model so its headlamps face a head-on, low camera. */
  view?: "three-quarter" | "front";
  /** Page-open sequence 0..2: 0 pitch black, 0→1 headlamps ignite, 1→2 studio light comes up. Absent = 2. */
  intro?: RefObject<number>;
};
const lampOn = (intro?: RefObject<number>) => MathUtils.clamp(intro?.current ?? 2, 0, 1);
const dawn = (intro?: RefObject<number>) => MathUtils.clamp((intro?.current ?? 2) - 1, 0, 1);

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

// Emissive lamp materials (e.g. Revuelto: "Headlight_light", "Light" = DRL strip). Front lamps only, not tail lights.
const HEADLAMP_NAME = /head.?light.?ligh|^light$|daylight|drl/i;

let glowTexture: CanvasTexture | null = null;
function headlampGlow() {
  if (glowTexture) return glowTexture;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, "rgba(255,252,240,1)");
  r.addColorStop(0.12, "rgba(255,240,210,.85)");
  r.addColorStop(0.4, "rgba(255,215,160,.2)");
  r.addColorStop(1, "rgba(255,200,140,0)");
  g.fillStyle = r;
  g.fillRect(0, 0, 128, 128);
  return (glowTexture = new CanvasTexture(c));
}

// Finds the headlamp materials, clones them (independent per viewer) and works out where the nose points:
// the lamps' centre is the front, so yaw = its direction. Each glow sits on the centroid of one side's bulb vertices.
const BULB_NAME = /head.?light.?light/i; // the projector bulb itself, not the DRL strip around it
function findHeadlamps(root: Object3D) {
  root.updateMatrixWorld(true);
  const box = new Box3();
  const mats = new Map<MeshStandardMaterial, MeshStandardMaterial>();
  const lampMeshes: Mesh[] = [];
  root.traverse((o) => {
    const mesh = o as Mesh;
    if (!mesh.isMesh || Array.isArray(mesh.material)) return;
    const m = mesh.material as MeshStandardMaterial;
    if (!m || !HEADLAMP_NAME.test(m.name || "")) return;
    box.expandByObject(mesh);
    lampMeshes.push(mesh);
    let cl = mats.get(m);
    if (!cl) { cl = m.clone(); mats.set(m, cl); }
    mesh.material = cl;
  });
  if (box.isEmpty()) return null;
  const c = box.getCenter(new Vector3());
  const yaw = Math.atan2(c.x, c.z);
  const side = new Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
  const fwd = new Vector3(Math.sin(yaw), 0, Math.cos(yaw));
  const mid = c.dot(side);
  const bulbs = lampMeshes.filter((m) => BULB_NAME.test((m.material as MeshStandardMaterial).name || ""));
  const sums = [new Vector3(), new Vector3()];
  const counts = [0, 0];
  const v = new Vector3();
  for (const mesh of bulbs.length ? bulbs : lampMeshes) {
    const pos = mesh.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(mesh.matrixWorld);
      const k = v.dot(side) < mid ? 0 : 1;
      sums[k].add(v);
      counts[k]++;
    }
  }
  const glows = sums.flatMap((sum, k) => (counts[k] ? [sum.divideScalar(counts[k]).addScaledVector(fwd, 0.04)] : []));
  return { yaw, mats: [...mats.values()], glows };
}

// GLB convention: paintable materials have "paint" in their name.
function GltfCar({ url, color, lights, faceFront, intro }: { url: string; color: string; lights?: RefObject<number>; faceFront?: boolean; intro?: RefObject<number> }) {
  const { scene } = useGLTF(url, "/draco/"); // self-hosted decoder (public/draco), no CDN dependency
  // Clone the cached GLTF scene per viewer: in Three.js an Object3D can only have one parent,
  // so mounting the raw singleton in both Hero and ModelCarousel (or across route transitions)
  // steals the car out of the first Canvas.
  const { model, paintMats, lamps } = useMemo(() => {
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
    return { model: root, paintMats: clonedList, lamps: lights || faceFront ? findHeadlamps(root) : null };
  }, [scene, lights, faceFront]);
  const glowMats = useRef<(SpriteMaterial | null)[]>([]);
  const applied = useRef(-1);

  useFrame(() => {
    if (!lamps || !lights) return;
    const on = lampOn(intro);
    const l = MathUtils.clamp(lights.current ?? 0, 0, 1) * on;
    if (l + on === applied.current) return;
    applied.current = l + on;
    for (const m of lamps.mats) m.emissiveIntensity = (0.1 + 10 * l) * on;
    for (const g of glowMats.current) if (g) g.opacity = l;
  });

  useEffect(() => {
    for (const m of paintMats) {
      m.color.set(color);
      m.needsUpdate = true;
    }
  }, [paintMats, color]);

  useEffect(() => {
    return () => {
      for (const m of paintMats) m.dispose();
      for (const m of lamps?.mats ?? []) m.dispose();
    };
  }, [paintMats, lamps]);

  if (!lamps) return <primitive object={model} dispose={null} />;
  return (
    <group rotation-y={faceFront ? -lamps.yaw : 0}>
      <primitive object={model} dispose={null} />
      {lights && lamps.glows.map((p, i) => (
        <sprite key={i} position={p} scale={0.7}>
          <spriteMaterial ref={(m) => { glowMats.current[i] = m; }} map={headlampGlow()} blending={AdditiveBlending} depthWrite={false} transparent opacity={0} />
        </sprite>
      ))}
    </group>
  );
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
function FitCamera({ zoomAction, front }: { zoomAction?: ZoomAction | null; front?: boolean }) {
  const { camera, size, invalidate } = useThree();
  // Head-on the car is only ~2m wide, so the camera comes much closer for a filling close-up.
  const baseDist = size.width / size.height < 1 ? (front ? 7 : 11) : front ? 4.6 : 7.5;
  useEffect(() => {
    camera.position.setLength(baseDist);
  }, [camera, baseDist]);
  useEffect(() => {
    if (!zoomAction) return;
    if (zoomAction.delta === 0) {
      camera.position.setLength(baseDist);
      invalidate();
      return;
    }
    const cur = camera.position.length();
    const factor = zoomAction.delta < 0 ? 0.8 : 1.25;
    const next = Math.min(12, Math.max(2.6, cur * factor));
    camera.position.setLength(next);
    invalidate(); // on-demand canvases (hero) would otherwise wait for the next scroll to show it
  }, [camera, zoomAction, baseDist, invalidate]);
  return null;
}

// Scroll-driven yaw. The canvas renders on demand, so this asks for frames only while the car is still turning.
function Spin({ spin, lights, intro, snap, children }: { spin: RefObject<number>; lights?: RefObject<number>; intro?: RefObject<number>; snap: boolean; children: ReactNode }) {
  const ref = useRef<Group>(null);
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    let raf = 0;
    let lastLights = NaN;
    const watch = () => {
      const l = (lights?.current ?? 0) + 10 * (intro?.current ?? 2);
      if (l !== lastLights) { lastLights = l; invalidate(); }
      if (ref.current && Math.abs(ref.current.rotation.y - (spin.current ?? 0)) > 1e-4) invalidate();
      raf = requestAnimationFrame(watch);
    };
    watch();
    return () => cancelAnimationFrame(raf);
  }, [spin, lights, intro, invalidate]);
  useFrame((_, dt) => {
    if (!ref.current) return;
    const target = spin.current ?? 0;
    ref.current.rotation.y = snap ? target : MathUtils.damp(ref.current.rotation.y, target, 6, dt);
  });
  return <group ref={ref}>{children}</group>;
}

function Ready({ onReady }: { onReady: () => void }) {
  useEffect(() => { onReady(); }, [onReady]);
  return null;
}

// With a lamps ref the studio is night-dark while the headlamps burn and comes up as they go out.
function StudioLights({ lights, intro }: { lights?: RefObject<number>; intro?: RefObject<number> }) {
  const scene = useThree((st) => st.scene);
  const hemi = useRef<HemisphereLight>(null);
  const key = useRef<DirectionalLight>(null);
  const fill = useRef<DirectionalLight>(null);
  useFrame(() => {
    if (!lights) return;
    const day = (0.12 + 0.88 * (1 - MathUtils.clamp(lights.current ?? 0, 0, 1))) * dawn(intro);
    scene.environmentIntensity = day;
    if (hemi.current) hemi.current.intensity = 0.8 * day;
    if (key.current) key.current.intensity = 2 * day;
    if (fill.current) fill.current.intensity = 0.6 * day;
  });
  return (
    <>
      <hemisphereLight ref={hemi} args={["#ffffff", "#30343a", 0.8]} />
      <directionalLight ref={key} position={[5, 8, 5]} intensity={2} castShadow />
      <directionalLight ref={fill} position={[-6, 4, -4]} intensity={0.6} />
    </>
  );
}

// "rotate" mode leaves the wheel to page scroll; Ctrl+wheel (also what trackpad pinch sends) still zooms.
function CtrlZoom() {
  const { camera, gl, invalidate } = useThree();
  useEffect(() => {
    const el = gl.domElement;
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      camera.position.setLength(MathUtils.clamp(camera.position.length() * (1 + e.deltaY * 0.002), 2.6, 12));
      invalidate();
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [camera, gl, invalidate]);
  return null;
}

// On-demand canvases don't notice material edits (paint colour), so request a frame when it changes.
function Redraw({ dep }: { dep: unknown }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => { invalidate(); }, [dep, invalidate]);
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

export default function CarScene({ color, modelUrl, autoRotate = true, active = true, zoomAction, onCapture, spin, controls = "full", captureSeq = 0, onReady, lights, view = "three-quarter", intro }: SceneProps) {
  // Starts at 1.5x and drops to 1x when the GPU can't keep up (PerformanceMonitor below).
  const [dpr, setDpr] = useState(1.5);
  const car = modelUrl ? (
    <ModelBoundary key={modelUrl} fallback={<ProceduralCar color={color} />}>
      <GltfCar url={modelUrl} color={color} lights={lights} faceFront={view === "front"} intro={intro} />
    </ModelBoundary>
  ) : <ProceduralCar color={color} />;
  // Contact shadows are baked once; under Spin they sit inside the turning group, so they turn with the car for free.
  const shadow = <ContactShadows key={`shadow-${modelUrl ?? "proc"}`} position={[0, 0, 0]} opacity={0.6} scale={12} blur={2.5} far={4} resolution={256} frames={1} />;
  const frameloop = onCapture ? "always" : !active ? "never" : spin ? "demand" : "always";
  return (
    <Canvas
      shadows="percentage" // three r187 deprecates PCFSoftShadowMap (R3F's default for `shadows`) and falls back to PCF anyway
      dpr={onCapture ? 1 : dpr}
      frameloop={frameloop}
      resize={{ offsetSize: true }}
      camera={{ position: view === "front" ? [0, 0.75, 7] : [5, 2.5, 5], fov: 40 }}
      aria-label="Mô hình xe 3D"
      gl={{ preserveDrawingBuffer: !!onCapture, powerPreference: "high-performance" }}
    >
      {/* Only on continuous loops: idle gaps of an on-demand canvas would read as low FPS. */}
      {frameloop === "always" && !onCapture && <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.5)} flipflops={3} onFallback={() => setDpr(1)} />}
      <FitCamera zoomAction={zoomAction} front={view === "front"} />
      {/* Studio reflections built in-scene (no HDR download) so metallic paint is not black. */}
      <Environment resolution={128}>
        <Lightformer intensity={2} position={[0, 5, 0]} scale={[10, 10, 1]} rotation-x={Math.PI / 2} />
        <Lightformer intensity={1.5} position={[-6, 2, 0]} scale={[10, 2, 1]} rotation-y={Math.PI / 2} />
        <Lightformer intensity={1.5} position={[6, 2, 0]} scale={[10, 2, 1]} rotation-y={-Math.PI / 2} />
        <Lightformer intensity={1} position={[0, 2, -6]} scale={[10, 2, 1]} />
      </Environment>
      <StudioLights lights={lights} intro={intro} />
      <Suspense fallback={null}>
        {spin ? <Spin spin={spin} lights={lights} intro={intro} snap={!!onCapture}>{car}{shadow}</Spin> : <>{car}{shadow}</>}
        {spin && <Redraw dep={color} />}
        {onReady && <Ready onReady={onReady} />}
        {onCapture && <Capture key={captureSeq} onCapture={onCapture} />}
      </Suspense>
      {/* Wheel/pinch zoom only in "full"; "rotate" lets the wheel scroll the page and zooms on Ctrl+wheel. */}
      {controls === "rotate" && <CtrlZoom />}
      <OrbitControls enabled={controls !== "none"} autoRotate={autoRotate && active && !spin} autoRotateSpeed={0.8} enablePan={false}
        enableZoom={controls === "full"} enableDamping dampingFactor={0.08} zoomSpeed={0.85} minDistance={2.6} maxDistance={12} maxPolarAngle={Math.PI / 2.1} />
    </Canvas>
  );
}

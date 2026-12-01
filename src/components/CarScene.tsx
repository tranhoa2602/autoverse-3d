"use client";

import { ContactShadows, Environment, Lightformer, OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Component, Suspense, useEffect, useMemo, useRef, type ReactNode } from "react";
import { Box3, ExtrudeGeometry, Shape, Vector3, type Mesh, type MeshStandardMaterial } from "three";

export type SceneProps = { color: string; modelUrl?: string | null; autoRotate?: boolean; onCapture?: (canvas: HTMLCanvasElement) => void };

// A missing or broken model file falls back to the procedural car instead of crashing the page.
class ModelBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

// GLB convention: paintable materials have "paint" in their name.
function GltfCar({ url, color }: { url: string; color: string }) {
  const { scene } = useGLTF(url, "/draco/"); // self-hosted decoder (public/draco), no CDN dependency
  // Clone the cached GLTF scene per viewer: in Three.js an Object3D can only have one parent,
  // so mounting the raw singleton in both Hero and ModelCarousel (or across route transitions)
  // steals the car out of the first Canvas.
  const model = useMemo(() => {
    const root = scene.clone(true);
    root.position.set(0, 0, 0);
    root.rotation.set(0, 0, 0);
    root.scale.setScalar(1);
    root.updateMatrixWorld(true); // child transforms must be current before measuring
    let box = new Box3().setFromObject(root);
    let size = box.getSize(new Vector3());
    // Z-up exports: height is never a car's longest side, so lay it back down.
    if (size.y > Math.min(size.x, size.z)) {
      root.rotation.x = -Math.PI / 2;
      root.updateMatrixWorld(true);
      box = new Box3().setFromObject(root);
      size = box.getSize(new Vector3());
    }
    const s = 4.4 / Math.max(size.x, size.z);
    const c = box.getCenter(new Vector3());
    root.scale.setScalar(s);
    root.position.set(-c.x * s, -box.min.y * s, -c.z * s);
    // Clone paint materials so each viewer has independent paint color state.
    root.traverse((o) => {
      const mesh = o as Mesh;
      if (!mesh.isMesh || !mesh.material) return;
      if (Array.isArray(mesh.material)) {
        mesh.material = mesh.material.map((m) => (m?.name?.toLowerCase().includes("paint") ? m.clone() : m));
      } else if (mesh.material.name?.toLowerCase().includes("paint")) {
        mesh.material = mesh.material.clone();
      }
    });
    return root;
  }, [scene]);

  useEffect(() => {
    model.traverse((o) => {
      const mesh = o as Mesh;
      if (!mesh.isMesh || !mesh.material) return;
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const m of mats) {
        if (m?.name?.toLowerCase().includes("paint")) (m as MeshStandardMaterial).color.set(color);
      }
    });
  }, [model, color]);

  useEffect(() => {
    return () => {
      model.traverse((o) => {
        const mesh = o as Mesh;
        if (!mesh.isMesh || !mesh.material) return;
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        for (const m of mats) {
          if (m?.name?.toLowerCase().includes("paint")) m.dispose();
        }
      });
    };
  }, [model]);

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
function FitCamera() {
  const { camera, size } = useThree();
  useEffect(() => {
    camera.position.setLength(size.width / size.height < 1 ? 11 : 7.5);
  }, [camera, size.width, size.height]);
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

export default function CarScene({ color, modelUrl, autoRotate = true, onCapture }: SceneProps) {
  return (
    <Canvas shadows dpr={[1, 2]} camera={{ position: [5, 2.5, 5], fov: 40 }} aria-label="Mô hình xe 3D"
      gl={{ preserveDrawingBuffer: !!onCapture }}>
      <FitCamera />
      {/* Studio reflections built in-scene (no HDR download) so metallic paint is not black. */}
      <Environment resolution={256}>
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
        {onCapture && <Capture onCapture={onCapture} />}
      </Suspense>
      <ContactShadows position={[0, 0, 0]} opacity={0.6} scale={12} blur={2.5} far={4} />
      {/* No wheel zoom: scrolling the page over a big viewer must scroll, not zoom the car. */}
      <OrbitControls autoRotate={autoRotate} autoRotateSpeed={0.8} enablePan={false} enableZoom={false}
        minDistance={4} maxDistance={13} maxPolarAngle={Math.PI / 2.1} />
    </Canvas>
  );
}

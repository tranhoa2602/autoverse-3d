"use client";

import { ContactShadows, OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo } from "react";
import { ExtrudeGeometry, Shape, type Mesh, type MeshStandardMaterial } from "three";

export type SceneProps = { color: string; modelUrl?: string | null; autoRotate?: boolean };

// GLB convention: paintable materials have "paint" in their name.
function GltfCar({ url, color }: { url: string; color: string }) {
  const { scene } = useGLTF(url);
  useEffect(() => {
    scene.traverse((o) => {
      const m = (o as Mesh).material as MeshStandardMaterial | undefined;
      if ((o as Mesh).isMesh && m?.name?.toLowerCase().includes("paint")) m.color.set(color);
    });
  }, [scene, color]);
  return <primitive object={scene} />;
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

export default function CarScene({ color, modelUrl, autoRotate = true }: SceneProps) {
  return (
    <Canvas shadows dpr={[1, 2]} camera={{ position: [5, 2.5, 5], fov: 40 }} aria-label="Mô hình xe 3D">
      <FitCamera />
      <hemisphereLight args={["#ffffff", "#30343a", 0.8]} />
      <directionalLight position={[5, 8, 5]} intensity={2} castShadow />
      <directionalLight position={[-6, 4, -4]} intensity={0.6} />
      <Suspense fallback={null}>
        {modelUrl ? <GltfCar url={modelUrl} color={color} /> : <ProceduralCar color={color} />}
      </Suspense>
      <ContactShadows position={[0, 0, 0]} opacity={0.6} scale={12} blur={2.5} far={4} />
      <OrbitControls autoRotate={autoRotate} autoRotateSpeed={0.8} enablePan={false}
        minDistance={4} maxDistance={13} maxPolarAngle={Math.PI / 2.1} />
    </Canvas>
  );
}

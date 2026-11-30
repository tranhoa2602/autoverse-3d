"use client";

import { ContactShadows, OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect } from "react";
import type { Mesh, MeshStandardMaterial } from "three";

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

// Fallback so every listing renders in 3D even without a model file.
function ProceduralCar({ color }: { color: string }) {
  const paint = <meshStandardMaterial color={color} metalness={0.6} roughness={0.3} />;
  const wheels: [number, number][] = [[1.3, 0.85], [1.3, -0.85], [-1.3, 0.85], [-1.3, -0.85]];
  return (
    <group position={[0, 0.35, 0]}>
      <mesh castShadow position={[0, 0.35, 0]}><boxGeometry args={[4, 0.6, 1.8]} />{paint}</mesh>
      <mesh castShadow position={[-0.2, 0.9, 0]}><boxGeometry args={[2.2, 0.55, 1.6]} />{paint}</mesh>
      <mesh position={[-0.2, 0.9, 0]}>
        <boxGeometry args={[2.25, 0.45, 1.62]} />
        <meshStandardMaterial color="#111" metalness={0.9} roughness={0.1} transparent opacity={0.85} />
      </mesh>
      {wheels.map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 0, z]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.38, 0.38, 0.28, 32]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

export default function CarScene({ color, modelUrl, autoRotate = true }: SceneProps) {
  return (
    <Canvas shadows dpr={[1, 2]} camera={{ position: [5, 2.5, 5], fov: 40 }} aria-label="Mô hình xe 3D">
      <hemisphereLight args={["#ffffff", "#30343a", 0.8]} />
      <directionalLight position={[5, 8, 5]} intensity={2} castShadow />
      <directionalLight position={[-6, 4, -4]} intensity={0.6} />
      <Suspense fallback={null}>
        {modelUrl ? <GltfCar url={modelUrl} color={color} /> : <ProceduralCar color={color} />}
      </Suspense>
      <ContactShadows position={[0, 0, 0]} opacity={0.6} scale={12} blur={2.5} far={4} />
      <OrbitControls autoRotate={autoRotate} autoRotateSpeed={0.8} enablePan={false}
        minDistance={4} maxDistance={10} maxPolarAngle={Math.PI / 2.1} />
    </Canvas>
  );
}

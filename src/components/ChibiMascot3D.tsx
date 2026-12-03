"use client";

import { Environment, Lightformer, useGLTF } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Component, Suspense, useMemo, useRef, type ReactNode } from "react";
import { Box3, Vector3, type Group } from "three";

export type ChibiMood = "idle" | "thinking" | "talking";

const CHARACTER_URL = "/character/NhanVien.glb";

class MascotBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

function CharacterModel({ mood, hovered, framing }: { mood: ChibiMood; hovered: boolean; framing: "full" | "bust" }) {
  const { scene } = useGLTF(CHARACTER_URL, "/draco/");
  const groupRef = useRef<Group>(null);
  const haloRef = useRef<Group>(null);

  const model = useMemo(() => {
    const root = scene.clone(true);
    root.position.set(0, 0, 0);
    root.rotation.set(0, 0, 0);
    root.scale.setScalar(1);
    root.updateMatrixWorld(true);
    const box = new Box3().setFromObject(root);
    const size = box.getSize(new Vector3());
    const center = box.getCenter(new Vector3());
    const h = size.y || 1;
    // Scale character to ~1.45 units tall so full head, outstretched hand, tablet, and shoes have generous breathing room
    const s = 1.45 / h;
    root.scale.setScalar(s);
    // Center X/Z; for "bust" framing (chat header) shift slightly lower so head & upper torso are centered
    const yOffset = framing === "bust" ? -center.y * s - 0.28 : -center.y * s;
    root.position.set(-center.x * s, yOffset, -center.z * s);
    return root;
  }, [scene, framing]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      const bobSpeed = mood === "talking" ? 6.5 : mood === "thinking" ? 3.2 : 2.1;
      const bobAmp = mood === "talking" ? 0.065 : 0.035;
      groupRef.current.position.y = Math.sin(t * bobSpeed) * bobAmp;

      const targetRotY = hovered ? 0.28 : Math.sin(t * 0.95) * 0.22;
      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.08;

      const targetRotZ =
        mood === "thinking"
          ? Math.sin(t * 2.5) * 0.1
          : mood === "talking"
            ? Math.sin(t * 5.2) * 0.05
            : Math.sin(t * 1.2) * 0.025;
      groupRef.current.rotation.z += (targetRotZ - groupRef.current.rotation.z) * 0.1;
    }

    if (haloRef.current) {
      haloRef.current.rotation.z = t * 3.5;
      haloRef.current.visible = mood === "thinking";
    }
  });

  return (
    <group ref={groupRef}>
      <group ref={haloRef} position={[0, framing === "bust" ? 0.62 : 0.92, 0]} rotation={[Math.PI / 2, 0, 0]} visible={false}>
        <mesh>
          <torusGeometry args={[0.32, 0.022, 12, 32]} />
          <meshStandardMaterial color="#ff6b00" emissive="#ff6b00" emissiveIntensity={1.6} />
        </mesh>
      </group>
      <primitive object={model} dispose={null} />
    </group>
  );
}

export default function ChibiMascot3D({
  mood = "idle",
  hovered = false,
  framing = "full",
}: {
  mood?: ChibiMood;
  hovered?: boolean;
  framing?: "full" | "bust";
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, framing === "bust" ? 0.15 : 0.02, framing === "bust" ? 1.85 : 2.95], fov: 38 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%", display: "block", pointerEvents: "none" }}
    >
      <Environment resolution={64}>
        <Lightformer intensity={2.2} position={[0, 4, 2]} scale={[6, 6, 1]} rotation-x={Math.PI / 3} />
        <Lightformer intensity={1.4} position={[-4, 1, 2]} scale={[6, 3, 1]} rotation-y={Math.PI / 3} />
        <Lightformer intensity={1.2} position={[4, 1, 2]} scale={[6, 3, 1]} rotation-y={-Math.PI / 3} color="#fff2e6" />
      </Environment>
      <ambientLight intensity={0.85} />
      <directionalLight position={[2.5, 4, 3.5]} intensity={1.5} color="#fff9f2" />
      <directionalLight position={[-3, 1.5, -2]} intensity={0.75} color="#ff6b00" />
      <Suspense fallback={null}>
        <MascotBoundary>
          <CharacterModel mood={mood} hovered={hovered} framing={framing} />
        </MascotBoundary>
      </Suspense>
    </Canvas>
  );
}

useGLTF.preload(CHARACTER_URL, "/draco/");

"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { HERO, pose } from "@/lib/hero";

const CarScene = dynamic(() => import("@/components/CarScene"), { ssr: false });
const { count, width, height } = HERO.frames;

// Steps the hero intro through pose(0..1), capturing and uploading each frame.
export default function FrameRenderer({ from = 0 }: { from?: number }) {
  const [frame, setFrame] = useState(from);
  const [errors, setErrors] = useState(0);
  const spin = useRef(0);
  const lights = useRef(1);
  const p = pose(frame / (count - 1));
  spin.current = p.yaw;
  lights.current = p.lights;
  const done = frame >= count;

  async function save(canvas: HTMLCanvasElement) {
    const res = await fetch("/api/dev/frames", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ frame, dataUrl: canvas.toDataURL("image/webp", 0.82) }),
    });
    if (!res.ok) setErrors((e) => e + 1);
    setFrame((f) => f + 1);
  }

  return (
    <div className="container" style={{ padding: "32px 0" }}>
      <h1>Render hero intro frames</h1>
      <p id="frames-log">{done ? `DONE, ${errors} errors` : `frame ${frame + 1}/${count}`}</p>
      {!done && (
        <div style={{ width, height }}>
          <CarScene color={HERO.paints[0].hex} modelUrl={HERO.modelUrl} view="front" autoRotate={false}
            spin={spin} lights={lights} controls="none" captureSeq={frame} onCapture={save} />
        </div>
      )}
    </div>
  );
}

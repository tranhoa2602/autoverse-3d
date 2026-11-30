"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const CarScene = dynamic(() => import("@/components/CarScene"), { ssr: false });

type Job = { slug: string; color: string; modelUrl: string };

// Renders one car at a time in a fixed 1200×750 canvas, uploads it, then moves on.
export default function ThumbRenderer({ cars }: { cars: Job[] }) {
  const [i, setI] = useState(0);
  const [log, setLog] = useState<string[]>([]);
  const car = cars[i];

  async function save(canvas: HTMLCanvasElement) {
    const res = await fetch("/api/dev/thumbs", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug: car.slug, dataUrl: canvas.toDataURL("image/webp", 0.85) }),
    });
    setLog((l) => [...l, `${res.ok ? "✓" : "✗"} ${car.slug}`]);
    setI((n) => n + 1);
  }

  return (
    <div className="container" style={{ padding: "32px 0" }}>
      <h1>Render thumbnails ({Math.min(i, cars.length)}/{cars.length})</h1>
      <pre id="thumb-log">{log.join("\n")}{i >= cars.length ? "\nDONE" : ""}</pre>
      {car && (
        <div style={{ width: 1200, height: 750 }}>
          <CarScene key={car.slug} color={car.color} modelUrl={car.modelUrl} autoRotate={false} onCapture={save} />
        </div>
      )}
    </div>
  );
}

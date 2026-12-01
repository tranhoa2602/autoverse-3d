"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

// three.js stays out of the server bundle and out of pages without a viewer.
const CarScene = dynamic(() => import("./CarScene"), {
  ssr: false,
  loading: () => <div className="viewer-loading">Đang tải mô hình 3D…</div>,
});

export default function CarViewer({ colors, modelUrl, autoRotate }: {
  colors: string[]; modelUrl?: string | null; autoRotate?: boolean;
}) {
  const [color, setColor] = useState(colors[0] ?? "#c0c0c0");
  return (
    <div className="viewer" data-lenis-prevent>
      <CarScene color={color} modelUrl={modelUrl} autoRotate={autoRotate} />
      <span className="viewer-hint" aria-hidden>⟲ Kéo để xoay</span>
      {colors.length > 1 && (
        <div className="viewer-overlay" role="group" aria-label="Chọn màu sơn">
          {colors.map((c) => (
            <button key={c} type="button" className="swatch" style={{ background: c }}
              aria-label={`Màu ${c}`} aria-pressed={c === color} onClick={() => setColor(c)} />
          ))}
        </div>
      )}
    </div>
  );
}

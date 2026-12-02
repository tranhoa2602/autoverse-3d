"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

// three.js stays out of the server bundle and out of pages without a viewer.
const CarScene = dynamic(() => import("./CarScene"), {
  ssr: false,
  loading: () => <div className="viewer-loading">Đang tải mô hình 3D…</div>,
});

export default function CarViewer({ colors, modelUrl, autoRotate }: {
  colors: string[]; modelUrl?: string | null; autoRotate?: boolean;
}) {
  const [color, setColor] = useState(colors[0] ?? "#c0c0c0");
  const [inView, setInView] = useState(true);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "150px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="viewer" data-lenis-prevent>
      <CarScene color={color} modelUrl={modelUrl} autoRotate={autoRotate} active={inView} />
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

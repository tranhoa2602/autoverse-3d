"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type RefObject } from "react";

// three.js stays out of the server bundle and out of pages without a viewer.
const CarScene = dynamic(() => import("./CarScene"), {
  ssr: false,
  loading: () => <div className="viewer-loading">Đang tải mô hình 3D…</div>,
});

export default function CarViewer({ colors, modelUrl, autoRotate, spin }: {
  colors: string[]; modelUrl?: string | null; autoRotate?: boolean; spin?: RefObject<number>;
}) {
  const [color, setColor] = useState(colors[0] ?? "#c0c0c0");
  const [inView, setInView] = useState(false);
  const [seen, setSeen] = useState(false); // the model (several MB) is only fetched once the viewer comes near the screen
  const [zoomAction, setZoomAction] = useState<{ seq: number; delta: number } | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  const triggerZoom = (delta: number) => setZoomAction((prev) => ({ seq: (prev?.seq ?? 0) + 1, delta }));

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") { setInView(true); setSeen(true); return; }
    const io = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (entry.isIntersecting) setSeen(true);
    }, { rootMargin: "300px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="viewer" data-lenis-prevent>
      {seen ? <CarScene color={color} modelUrl={modelUrl} autoRotate={autoRotate} active={inView} zoomAction={zoomAction} spin={spin} />
        : <div className="viewer-loading">Đang tải mô hình 3D…</div>}
      <span className="viewer-hint" aria-hidden>⟲ Kéo xoay · Cuộn để zoom</span>
      <div className="viewer-zoom" role="group" aria-label="Thu phóng mô hình 3D">
        <button type="button" onClick={() => triggerZoom(-1)} aria-label="Phóng to" title="Phóng to">+</button>
        <button type="button" onClick={() => triggerZoom(1)} aria-label="Thu nhỏ" title="Thu nhỏ">−</button>
        <button type="button" onClick={() => triggerZoom(0)} aria-label="Mặc định" title="Đặt lại góc nhìn">⟲</button>
      </div>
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

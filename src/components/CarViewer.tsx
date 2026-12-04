"use client";

import ThreeSixtyRoundedIcon from "@mui/icons-material/ThreeSixtyRounded";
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
  const wrapRef = useRef<HTMLDivElement>(null);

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
      {seen ? <CarScene color={color} modelUrl={modelUrl} autoRotate={autoRotate} active={inView} spin={spin} />
        : <div className="viewer-loading">Đang tải mô hình 3D…</div>}
      <span className="viewer-hint" aria-hidden>
        <ThreeSixtyRoundedIcon sx={{ fontSize: 15, verticalAlign: "middle", marginRight: "5px" }} />
        Kéo xoay · Cuộn để zoom
      </span>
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

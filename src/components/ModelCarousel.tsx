"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import CarViewer from "./CarViewer";

export type CarouselCar = { slug: string; title: string; price: string; colors: string[]; modelUrl: string };

// Only the active slide mounts a WebGL canvas: N canvases at once would exhaust GPU contexts on phones.
export default function ModelCarousel({ cars }: { cars: CarouselCar[] }) {
  const [i, setI] = useState(0);
  const [dragging, setDragging] = useState(false);
  const stripRef = useRef<HTMLUListElement>(null);
  const dragRef = useRef({ down: false, startX: 0, startLeft: 0, moved: false });
  if (!cars.length) return null;
  const car = cars[i];
  const go = (d: number) => setI((n) => (n + d + cars.length) % cars.length);

  const onPointerDown = (e: React.PointerEvent<HTMLUListElement>) => {
    if (e.pointerType === "touch" || e.button !== 0 || !stripRef.current) return;
    dragRef.current = { down: true, startX: e.clientX, startLeft: stripRef.current.scrollLeft, moved: false };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLUListElement>) => {
    if (!dragRef.current.down || !stripRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    if (!dragRef.current.moved && Math.abs(dx) > 4) {
      dragRef.current.moved = true;
      setDragging(true);
    }
    if (dragRef.current.moved) {
      stripRef.current.scrollLeft = dragRef.current.startLeft - dx;
    }
  };

  const endDrag = () => {
    if (!dragRef.current.down) return;
    dragRef.current.down = false;
    setDragging(false);
    // Reset moved flag after the click event tick so a drag never triggers chip selection
    setTimeout(() => { dragRef.current.moved = false; }, 0);
  };

  return (
    <div className="carousel" role="region" aria-roledescription="carousel" aria-label="Bộ sưu tập 3D"
      onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}>
      <div className="carousel-stage">
        <CarViewer key={car.slug} colors={car.colors} modelUrl={car.modelUrl} />
        <button type="button" className="carousel-nav prev" onClick={() => go(-1)} aria-label="Xe trước">←</button>
        <button type="button" className="carousel-nav next" onClick={() => go(1)} aria-label="Xe sau">→</button>
      </div>
      <div className="carousel-info" aria-live="polite">
        <div>
          <span className="muted">{i + 1} / {cars.length}</span>
          <h3>{car.title}</h3>
          <span className="price">{car.price}</span>
        </div>
        <Link href={`/cars/${car.slug}`} className="btn btn-primary">Xem chi tiết xe</Link>
      </div>
      <ul
        ref={stripRef}
        className={`carousel-strip${dragging ? " is-dragging" : ""}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
      >
        {cars.map((c, n) => (
          <li key={c.slug}>
            <button
              type="button"
              className="chip"
              aria-pressed={n === i}
              onClick={() => { if (!dragRef.current.moved) setI(n); }}
            >
              {c.title}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

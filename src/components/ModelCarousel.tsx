"use client";

import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import Link from "next/link";
import { useRef, useState } from "react";
import { DEFAULT_LOCALE, getDict, type Locale } from "@/lib/i18n";
import CarViewer from "./CarViewer";

export type CarouselCar = { slug: string; title: string; price: string; colors: string[]; modelUrl: string };

// Only the active slide mounts a WebGL canvas: N canvases at once would exhaust GPU contexts on phones.
export default function ModelCarousel({ cars, locale = DEFAULT_LOCALE }: { cars: CarouselCar[]; locale?: Locale }) {
  const dict = getDict(locale);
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
    <div className="carousel" role="region" aria-roledescription="carousel" aria-label={dict.common.collection3d}
      onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}>
      <div className="carousel-stage">
        <CarViewer key={car.slug} colors={car.colors} modelUrl={car.modelUrl} />
        <button type="button" className="carousel-nav prev" onClick={() => go(-1)} aria-label={dict.common.prevCar}>
          <ChevronLeftRoundedIcon sx={{ fontSize: 26 }} aria-hidden />
        </button>
        <button type="button" className="carousel-nav next" onClick={() => go(1)} aria-label={dict.common.nextCar}>
          <ChevronRightRoundedIcon sx={{ fontSize: 26 }} aria-hidden />
        </button>
      </div>
      <div className="carousel-info" aria-live="polite">
        <div>
          <span className="muted">{i + 1} / {cars.length}</span>
          <h3>{car.title}</h3>
          <span className="price">{car.price}</span>
        </div>
        <Link href={`/cars/${car.slug}`} className="btn btn-primary">
          <span>{dict.home.viewDetails}</span>
          <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} aria-hidden />
        </Link>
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

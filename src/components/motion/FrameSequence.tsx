"use client";

import { useEffect, useRef, type RefObject } from "react";
import { HERO, frameUrl } from "@/lib/hero";
import { useDict } from "../LocaleProvider";

const { count } = HERO.frames;

// For devices that skip live 3D: draws the pre-rendered intro frame for scroll progress t (0..1).
// One drawImage per changed frame, so phones that would stutter on WebGL hold 60fps.
export default function FrameSequence({ progress, active, onReady }: {
  progress: RefObject<number>; active: boolean; onReady?: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const label = useDict().hero.canvas(HERO.name);
  const imgs = useRef<HTMLImageElement[]>([]);
  const last = useRef("");

  useEffect(() => {
    imgs.current = Array.from({ length: count }, (_, i) => {
      const img = new Image();
      img.decoding = "async";
      img.src = frameUrl(i);
      return img;
    });
    imgs.current[0].decode().then(() => { last.current = ""; onReady?.(); }, () => {});
  }, [onReady]);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const fit = () => {
      const r = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * r);
      canvas.height = Math.round(canvas.clientHeight * r);
      last.current = "";
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(canvas);
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      let i = Math.round(Math.min(1, Math.max(0, progress.current ?? 0)) * (count - 1));
      while (i > 0 && !imgs.current[i]?.complete) i--; // not loaded yet: show the nearest earlier frame
      const img = imgs.current[i];
      const key = `${i}-${canvas.width}x${canvas.height}`;
      if (!img?.complete || !img.naturalWidth || key === last.current) return;
      last.current = key;
      const s = Math.min(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
      const w = img.naturalWidth * s, h = img.naturalHeight * s;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
    };
    tick();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [active, progress]);

  return <canvas ref={canvasRef} className="cine-canvas" role="img" aria-label={label} />;
}

"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";
import type { ZoomAction } from "@/components/CarScene";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Magnet from "@/components/Magnet";
import ProvincePlate from "@/components/ProvincePlate";
import { detectTier, type Tier } from "@/lib/device-tier";
import { formatVnd } from "@/lib/format";
import { HERO, frameUrl, pose } from "@/lib/hero";
import FrameSequence from "./FrameSequence";
import HeroTitle from "./HeroTitle";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CarScene = dynamic(() => import("@/components/CarScene"), { ssr: false });

export type ProvincePrice = { id: string; name: string; code: string; price: number };

const ty = (n: number) => `${(n / 1e9).toLocaleString("vi-VN", { maximumFractionDigits: 2 })} tỷ`;

// Persists across Next.js client-side <Link href="/"> navigations and F5 reloads in the same tab.
const SESSION_KEY = "autoverse_started_v1";
let introPlayedThisLoad = false;

// Home page opening, pinned and scrubbed by scroll:
// 1. head-on in the dark, headlamps burning, headline above;
// 2. lamps fade, the studio lights come up, the car shrinks and turns, its name and specs appear;
// 3. the car steps aside and the price flips through provinces.
// "low" devices get scene 3 as a still composition.
export default function CinemaHero({ prices, provinceId, total }: {
  prices: ProvincePrice[] | null; provinceId: string; total: number;
}) {
  const root = useRef<HTMLElement>(null);
  const progress = useRef(0); // intro t, 0..1
  const spin = useRef(0);
  const lights = useRef(1);
  const intro = useRef(introPlayedThisLoad ? 2 : 0); // page-open sequence, see CarScene's intro prop
  const [opened, setOpened] = useState(introPlayedThisLoad); // open sequence done: header, headline and chat appear
  const [tier, setTier] = useState<Tier | null>(null);
  const [paint, setPaint] = useState(0);
  const [inView, setInView] = useState(true);
  const [stageReady, setStageReady] = useState(false);
  const [interactive, setInteractive] = useState(false); // scroll finished: drag to turn, zoom buttons / Ctrl+wheel
  const [zoomAction, setZoomAction] = useState<ZoomAction | null>(null);
  const [entered, setEntered] = useState(introPlayedThisLoad); // skips START ENGINE gate on client-side return to home
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const fadeIntervalRef = useRef<number | null>(null);
  const zoom = (delta: number) => setZoomAction((z) => ({ seq: (z?.seq ?? 0) + 1, delta }));
  const markReady = useCallback(() => setStageReady(true), []);

  // Clean warm bass boost without overdrive/distortion
  const attachCleanBassEq = useCallback((el: HTMLAudioElement) => {
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      if (!audioCtxRef.current) audioCtxRef.current = new AC();
      const ctx = audioCtxRef.current;
      const src = ctx.createMediaElementSource(el);
      const lowShelf = ctx.createBiquadFilter();
      lowShelf.type = "lowshelf";
      lowShelf.frequency.value = 120;
      lowShelf.gain.value = 5.5;
      const gain = ctx.createGain();
      gain.gain.value = 1.4;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -3;
      comp.ratio.value = 4;
      src.connect(lowShelf).connect(gain).connect(comp).connect(ctx.destination);
    } catch {
      // Fallback to direct <audio>
    }
  }, []);

  const ensureAudio = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!audioRef.current) {
      const a = new Audio(HERO.startupAudioUrl);
      a.preload = "auto";
      attachCleanBassEq(a);
      audioRef.current = a;
    }
    return audioRef.current;
  }, [attachCleanBassEq]);

  const stopStartupSound = useCallback(() => {
    if (fadeTimerRef.current !== null) {
      window.clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
    if (fadeIntervalRef.current !== null) {
      window.clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }
    const a = audioRef.current;
    if (a) {
      a.pause();
      a.currentTime = 0;
    }
  }, []);

  const fadeOutStartupSound = useCallback((durationMs = 650) => {
    const el = audioRef.current;
    if (!el || el.paused) return;
    if (fadeIntervalRef.current !== null) window.clearInterval(fadeIntervalRef.current);
    const steps = Math.max(1, Math.round(durationMs / 40));
    const stepDrop = el.volume / steps;
    fadeIntervalRef.current = window.setInterval(() => {
      const nextVol = Math.max(0, el.volume - stepDrop);
      el.volume = nextVol;
      if (nextVol <= 0.01) stopStartupSound();
    }, 40);
  }, [stopStartupSound]);

  const scheduleSoundFadeOut = useCallback((delayMs = 1500, fadeMs = 650) => {
    if (fadeTimerRef.current !== null) window.clearTimeout(fadeTimerRef.current);
    fadeTimerRef.current = window.setTimeout(() => {
      fadeTimerRef.current = null;
      fadeOutStartupSound(fadeMs);
    }, delayMs);
  }, [fadeOutStartupSound]);

  const startStartupSound = useCallback(async () => {
    const startup = ensureAudio();
    if (!startup) return;
    stopStartupSound();
    if (audioCtxRef.current?.state === "suspended") {
      await audioCtxRef.current.resume().catch(() => {});
    }
    startup.muted = false;
    startup.currentTime = 0;
    startup.volume = 1;
    try {
      await startup.play();
    } catch {
      // Ignore if browser blocks playback
    }
  }, [ensureAudio, stopStartupSound]);

  // Called directly inside the user click/tap gesture to unlock audio on all browsers
  const handleIgnite = useCallback(() => {
    if (entered) return;
    try { window.sessionStorage.setItem(SESSION_KEY, "1"); } catch {}
    const startup = ensureAudio();
    if (audioCtxRef.current?.state === "suspended") {
      void audioCtxRef.current.resume();
    }
    if (startup) {
      if (tier === "high" && !stageReady) {
        startup.muted = true;
        startup.play().then(() => {
          startup.pause();
          startup.currentTime = 0;
          startup.muted = false;
        }).catch(() => { startup.muted = false; });
      } else {
        void startStartupSound();
      }
    }
    setEntered(true);
  }, [entered, ensureAudio, tier, stageReady, startStartupSound]);

  useEffect(() => {
    ensureAudio();
    return () => {
      stopStartupSound();
      audioRef.current = null;
      void audioCtxRef.current?.close();
      audioCtxRef.current = null;
    };
  }, [ensureAudio, stopStartupSound]);

  // Scrub through a handful of provinces and always land on the visitor's own.
  const flips = useMemo(() => {
    if (!prices) return [];
    const mine = prices.find((p) => p.id === provinceId) ?? prices[0];
    // Fixed length (6 samples + mine): a length change re-runs the pinned timeline below.
    return [...prices.filter((p, i) => i % 5 === 0 && p.id !== mine.id).slice(0, 6), mine];
  }, [prices, provinceId]);
  const [flip, setFlip] = useState(flips.length - 1);
  useEffect(() => setFlip(flips.length - 1), [flips.length]);
  const shown = flips[Math.min(flip, flips.length - 1)];
  const range = useMemo(() => prices && {
    min: prices.reduce((a, b) => (b.price < a.price ? b : a)),
    max: prices.reduce((a, b) => (b.price > a.price ? b : a)),
  }, [prices]);

  useEffect(() => {
    // Skip START ENGINE gate if already started once in this browser tab (e.g. accidental F5 reload)
    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") {
        introPlayedThisLoad = true;
        intro.current = 2;
        setEntered(true);
        setOpened(true);
      }
    } catch {}
    // ?tier=high|mid|low forces a level, for checking each one on any machine.
    const forced = new URLSearchParams(location.search).get("tier");
    setTier(forced === "high" || forced === "mid" || forced === "low" ? forced : detectTier());
  }, []);
  const cine = tier === "high" || tier === "mid";

  // Open in the dark: once the user taps the ignition gate, headlamps flicker on + V12 roars,
  // studio lights come up, then the sound fades out cleanly as the page finishes opening.
  useEffect(() => {
    if (!tier) return;
    if (introPlayedThisLoad) {
      intro.current = 2;
      setEntered(true);
      setOpened(true);
      return;
    }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      introPlayedThisLoad = true;
      setEntered(true);
      intro.current = 2;
      setOpened(true);
      return;
    }
    if (!entered) return;
    if (tier === "high" && !stageReady) {
      const t = setTimeout(() => { introPlayedThisLoad = true; intro.current = 2; setOpened(true); stopStartupSound(); }, 5000);
      return () => clearTimeout(t);
    }
    const tl = gsap.timeline({
      delay: 0.65,
      onComplete: () => {
        introPlayedThisLoad = true;
        scheduleSoundFadeOut(1500, 650);
      },
    });
    tl.call(() => {
      // If handleIgnite already started audio, keep it running; otherwise start it now
      if (!audioRef.current || audioRef.current.paused) {
        void startStartupSound();
      }
    }, [], 0);
    if (tier === "high") {
      intro.current = 0;
      tl.to(intro, { keyframes: [{ current: 0.8, duration: 0.08 }, { current: 0.1, duration: 0.1 }, { current: 1, duration: 0.5, ease: "power2.out" }] })
        .to(intro, { current: 2, duration: 1.2, ease: "power1.inOut" }, "+=0.5");
    } else {
      tl.fromTo(root.current!.querySelector(".cine-stage"), { autoAlpha: 0 },
        { keyframes: [{ autoAlpha: 0.8, duration: 0.08 }, { autoAlpha: 0.1, duration: 0.1 }, { autoAlpha: 1, duration: 0.6 }] })
        .to({}, { duration: 1.0 });
    }
    tl.call(() => setOpened(true), [], tier === "high" ? "-=0.9" : "-=0.7");
    return () => {
      tl.kill();
      stopStartupSound();
    };
  }, [tier, entered, stageReady, startStartupSound, scheduleSoundFadeOut, stopStartupSound]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useGSAP(() => {
    if (!cine) return;
    const q = gsap.utils.selector(root);
    const proxy = { t: 0, flip: 0 };
    const setPose = () => {
      const p = pose(proxy.t);
      progress.current = proxy.t;
      spin.current = p.yaw;
      lights.current = p.lights;
    };
    const mm = gsap.matchMedia();
    // narrow must match the stacked-hero @media in globals.css; wide is its exact complement.
    mm.add({ wide: "(min-width: 1025px), (min-width: 721px) and (orientation: landscape)", narrow: "(max-width: 720px), (orientation: portrait) and (max-width: 1024px)" }, (ctx) => {
      const { wide } = ctx.conditions as { wide: boolean };
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.current, start: "top top", end: "+=240%", pin: true, scrub: 0.6, anticipatePin: 1,
          onUpdate: (st) => setInteractive(st.progress > 0.8), // car has reached its scene-3 spot
        },
      });
      tl.to(q(".cine-progress"), { scaleX: 1, duration: 2 }, 0)
        // 1 → 2: lamps out, car shrinks and turns; the headline leaves, the name rises behind.
        .to(proxy, { t: 1, duration: 1.2, onUpdate: setPose }, 0)
        .to(q(".cine-stage"), { scale: wide ? 0.66 : 0.85, xPercent: wide ? 12 : 10, yPercent: wide ? -20 : -26, duration: 1.2 }, 0)
        .to(q(".cine-copy"), { autoAlpha: 0, y: -50, duration: 0.35 }, 0.1)
        .to(q(".cine-hint"), { autoAlpha: 0, duration: 0.1 }, 0)
        .fromTo(q(".cine-name"), { autoAlpha: 0, yPercent: 20 }, { autoAlpha: 1, yPercent: 0, duration: 0.5 }, 0.45)
        .fromTo(q(".cine-spec"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.15 }, 0.8)
        // 2 → 3: specs and name make way; the car grows into the left two-thirds for hands-on viewing,
        // the price panel slides in on the right and the plate flips through provinces.
        .to(q(".cine-spec, .cine-name"), { autoAlpha: 0, duration: 0.25 }, 1.3)
        .to(q(".cine-stage"), wide ? { scale: 0.85, xPercent: -2, yPercent: -28, duration: 0.4 } : { scale: 0.9, xPercent: 4, yPercent: -30, duration: 0.4 }, 1.3)
        .fromTo(q(".cine-deal"), { autoAlpha: 0, x: wide ? 50 : 0, y: wide ? 0 : 40 }, { autoAlpha: 1, x: 0, y: 0, duration: 0.35 }, 1.4)
        .fromTo(q(".cine-tools"), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.3 }, 1.5)
        .to(proxy, { flip: flips.length - 1, duration: 0.3, onUpdate: () => setFlip(Math.round(proxy.flip)) }, 1.45);
      setFlip(0);
      return () => { proxy.t = 0; setPose(); setFlip(flips.length - 1); };
    });
    return () => mm.revert();
  }, { scope: root, dependencies: [cine, flips.length], revertOnUpdate: true }); // revert old pin before re-pinning

  const stage = tier === "high" ? (
    <CarScene color={HERO.paints[paint].hex} modelUrl={HERO.modelUrl} view="front" spin={spin} lights={lights} intro={intro}
      active={inView} controls={interactive ? "rotate" : "none"} zoomAction={zoomAction} autoRotate={false} onReady={markReady} />
  ) : tier === "mid" ? (
    <FrameSequence progress={progress} active={inView} onReady={markReady} />
  ) : null;

  return (
    <section ref={root} className="cine" data-tier={tier ?? "pending"} data-stage-ready={stageReady || undefined} data-intro={opened ? undefined : ""} aria-label={`Giới thiệu ${HERO.name}`}>
      <noscript><style>{".cine-late, .cine-stage, .cine-copy, .cine-poster, .header, .chat-root { opacity: 1 !important; visibility: visible !important } .cine-gate { display: none !important }"}</style></noscript>
      {tier !== null && !entered && (
        <div
          className="cine-gate"
          role="button"
          tabIndex={0}
          onClick={handleIgnite}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleIgnite();
            }
          }}
          aria-label="Chạm để khởi động showroom AutoVerse 3D kèm âm thanh động cơ"
        >
          <div className="cine-gate-brand">
            <span className="cine-gate-dot" aria-hidden />
            <span>AUTOVERSE</span>
          </div>
          <div className="cine-gate-btn" aria-hidden>
            <span className="cine-gate-ring" />
            <span className="cine-gate-label">START</span>
            <small>ENGINE</small>
          </div>
          <p className="cine-gate-hint">Chạm để khởi động Showroom 3D</p>
        </div>
      )}
      <p className="cine-name" aria-hidden>{HERO.name}</p>

      <div className="cine-stage">
        {/* First frame (lamps on) is the LCP image; low tier shows the last frame (turned, lamps off). */}
        <img className="cine-poster" src={frameUrl(tier === "low" ? HERO.frames.count - 1 : 0)} alt={`Lamborghini ${HERO.name}`} fetchPriority="high" />
        {stage}
      </div>

      <div className="container cine-copy">
        <HeroTitle play={opened}>Chọn xe như đang đứng giữa showroom.</HeroTitle>
        <p className="hero-lead" data-hero>{total} mẫu xe xoay 360°, giá lăn bánh tính đúng tỉnh bạn đăng ký, lái thử tại đại lý trên cả nước.</p>
        <div className="hero-cta" data-hero>
          <Magnet padding={60} magnetStrength={4} maxOffset={14} disabled={tier !== "high"}>
            <Link href="/cars" className="btn btn-primary">Xem {total} xe đang bán</Link>
          </Magnet>
        </div>
      </div>

      <ul className="cine-specs cine-late" aria-label="Thông số">
        {HERO.specs.map((s) => <li key={s.value} className="cine-spec"><b>{s.value}</b>{s.label}</li>)}
      </ul>

      <div className="cine-tools" data-on={interactive || undefined}>
        {tier === "high" ? (
          <>
            <div className="cine-paints" role="group" aria-label="Màu sơn">
              {HERO.paints.map((p, i) => (
                <button key={p.hex} type="button" className="swatch" style={{ background: p.hex }} aria-label={p.name} title={p.name} aria-pressed={i === paint} onClick={() => setPaint(i)} />
              ))}
            </div>
            <div className="viewer-zoom cine-zoom" role="group" aria-label="Thu phóng mô hình 3D">
              <button type="button" onClick={() => zoom(-1)} aria-label="Phóng to" title="Phóng to">+</button>
              <button type="button" onClick={() => zoom(1)} aria-label="Thu nhỏ" title="Thu nhỏ">−</button>
              <button type="button" onClick={() => zoom(0)} aria-label="Đặt lại góc nhìn" title="Đặt lại góc nhìn">⟲</button>
            </div>
            <span className="cine-tools-hint">Kéo để xoay · Ctrl + cuộn để zoom</span>
          </>
        ) : (
          <Link href={`/cars/${HERO.slug}`} className="btn btn-sm">Xem 360°</Link>
        )}
      </div>

      {shown && range && (
        <div className="cine-deal cine-late">
          <p className="cine-deal-head">Một chiếc xe. {prices!.length} mức giá.</p>
          <div className="cine-deal-row">
            <span className="plate plate-lg cine-flip" key={shown.id} aria-hidden>
              <span className="plate-face"><b>{shown.code}</b><span>AV</span></span>
            </span>
            <div>
              <p className="muted">Lăn bánh {shown.name}</p>
              <p className="cine-price">{formatVnd(shown.price)}</p>
            </div>
          </div>
          <p className="muted cine-range">Thấp nhất {range.min.name} {ty(range.min.price)}, cao nhất {range.max.name} {ty(range.max.price)}. Lệ phí trước bạ và biển số khác nhau theo tỉnh.</p>
          <div className="cine-deal-cta">
            <Link href={`/cars/${HERO.slug}#dat-lich`} className="btn btn-primary">Đặt lái thử {HERO.name}</Link>
            <span className="cine-mine">Tỉnh của bạn <ProvincePlate provinceId={provinceId} /></span>
          </div>
        </div>
      )}
      {cine && <span className="cine-hint" aria-hidden>Cuộn xuống</span>}
      <div className="cine-progress" aria-hidden />
    </section>
  );
}

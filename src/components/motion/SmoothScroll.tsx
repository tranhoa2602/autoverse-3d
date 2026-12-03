"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

// Lenis drives scrolling; GSAP's ticker drives Lenis so ScrollTrigger stays in sync.
export default function SmoothScroll() {
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }

    const resetOnUnload = () => {
      if (!window.location.hash) window.scrollTo(0, 0);
    };
    window.addEventListener("beforeunload", resetOnUnload);

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => window.removeEventListener("beforeunload", resetOnUnload);
    }

    const lenis = new Lenis({ autoRaf: false, lerp: 0.1 });
    if (!window.location.hash) {
      lenis.scrollTo(0, { immediate: true });
    }
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.refresh();
    return () => {
      window.removeEventListener("beforeunload", resetOnUnload);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  return null;
}

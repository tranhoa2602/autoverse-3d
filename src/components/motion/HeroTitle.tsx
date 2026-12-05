"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, SplitText);

// Word-by-word rise for the hero headline; also fades in [data-hero] siblings after it.
export default function HeroTitle({ children, play = true }: { children: string; play?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    if (!play) return;
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      const split = SplitText.create(ref.current!, { type: "words", mask: "words" });
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(split.words, { yPercent: 110, duration: 1.2, stagger: 0.06 })
        .from("[data-hero]", { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.1 }, "-=0.8");
      return () => split.revert();
    });
  }, { dependencies: [play] });
  // The intro hides the hero copy (visibility) until START; the sr-only copy stays readable to screen readers meanwhile.
  return <h1 className="hero-title"><span className="sr-only">{children}</span><span ref={ref} aria-hidden>{children}</span></h1>;
}

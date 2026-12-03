"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, SplitText);

// Word-by-word rise for the hero headline; also fades in [data-hero] siblings after it.
export default function HeroTitle({ children, play = true }: { children: string; play?: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null);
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
  return <h1 ref={ref} className="hero-title">{children}</h1>;
}

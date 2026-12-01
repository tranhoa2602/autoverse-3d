"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Fades/slides direct children in, staggered, when the block scrolls into view.
export default function Reveal({ children, className, as: Tag = "div", y = 48 }: {
  children: React.ReactNode; className?: string; as?: "div" | "section" | "aside" | "ul"; y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(ref.current!.children, {
        y, autoAlpha: 0, duration: 0.75, ease: "power3.out", stagger: 0.06,
        clearProps: "transform,opacity,visibility",
        scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
      });
    });
  }, { scope: ref });
  return <Tag ref={ref as React.Ref<never>} className={className}>{children}</Tag>;
}

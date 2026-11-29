"use client";

import { useInView, useReducedMotion } from "motion/react";
import dynamic from "next/dynamic";
import { useRef } from "react";

// three.js is client-only and heavy: load it after hydration, in its own chunk.
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

/** Full-bleed 3D background for the hero. Pauses rendering when scrolled away. */
export function HeroCanvas() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion() ?? false;

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0" aria-hidden>
      {/* Static glow: visible instantly and while the 3D chunk loads. */}
      <div className="absolute top-1/2 left-1/2 size-[36rem] -translate-1/2 rounded-full bg-primary/20 blur-[120px] lg:left-[70%]" />
      <div className="absolute top-[30%] left-[60%] size-[22rem] rounded-full bg-secondary/15 blur-[100px]" />
      <HeroScene active={inView} reduced={reduced} />
    </div>
  );
}

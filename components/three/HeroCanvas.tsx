"use client";

import { useInView, useReducedMotion } from "motion/react";
import dynamic from "next/dynamic";
import { useRef } from "react";

// three.js is client-only and heavy: load it after hydration, in its own chunk.
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

/** Full-bleed 3D wallpaper. Idles when hidden or when motion is reduced. */
export function HeroCanvas({ forceReduced = false }: { forceReduced?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduced = (useReducedMotion() ?? false) || forceReduced;

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0" aria-hidden>
      {/* Static glow: visible instantly and while the 3D chunk loads. */}
      <div className="absolute top-1/2 left-1/2 size-[34rem] -translate-1/2 rounded-full bg-primary/20 blur-[120px]" />
      <div className="absolute top-[35%] left-[55%] size-[20rem] rounded-full bg-secondary/15 blur-[100px]" />
      <HeroScene active={inView} reduced={reduced} />
    </div>
  );
}

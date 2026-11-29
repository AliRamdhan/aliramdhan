"use client";

import { AnimatePresence, animate, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { profile, projects } from "@/data/portfolio";
import { useOS } from "./os-store";

const BOOT_KEY = "booted";
// Cards drop in as the counter passes each threshold.
const CARDS = projects.slice(0, 6).map((p, i) => ({
  ...p,
  at: 12 + i * 15,
  rotate: [-9, 6, -4, 11, -7, 3][i],
  offset: [-40, 30, -10, 55, -60, 15][i],
}));

/**
 * Boot screen: paper-white panel, name on the left, 000→100 counter in the middle,
 * project cards stacking up, then a wipe reveals the desktop. Shown once per session.
 */
export function BootLoader() {
  const { setBooted } = useOS();
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<"loading" | "exit" | "done">("loading");
  const skipRef = useRef<() => void>(() => {});

  useEffect(() => {
    // Returning visitor this session: html[data-booted] already hides us via CSS.
    if (document.documentElement.hasAttribute("data-booted")) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- skip straight to desktop
      setPhase("done");
      setBooted(true);
      return;
    }
    const pageLoaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", () => resolve(), { once: true });
    });
    const controls = animate(0, 100, {
      duration: reduce ? 0.6 : 2.6,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
    });
    skipRef.current = () => {
      controls.complete();
    };
    let cancelled = false;
    Promise.all([controls.finished, pageLoaded]).then(() => {
      if (cancelled) return;
      setCount(100);
      window.setTimeout(() => !cancelled && setPhase("exit"), reduce ? 50 : 280);
    });
    return () => {
      cancelled = true;
      controls.stop();
    };
  }, [reduce, setBooted]);

  function finish() {
    setPhase("done");
    setBooted(true);
    try {
      sessionStorage.setItem(BOOT_KEY, "1");
    } catch {
      /* ignore */
    }
  }

  if (phase === "done") return null;

  return (
    <motion.div
      id="boot-loader"
      role="progressbar"
      aria-label="Loading AliOS"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={count}
      onClick={() => skipRef.current()}
      initial={{ clipPath: "inset(0 0 0% 0)" }}
      animate={phase === "exit" ? { clipPath: "inset(0 0 100% 0)" } : undefined}
      transition={{ duration: reduce ? 0.2 : 1, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => phase === "exit" && finish()}
      className="fixed inset-0 z-[200] cursor-crosshair overflow-hidden bg-[#f3f2ee] text-[#111] select-none"
    >
      <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-baseline px-5 text-sm font-bold tracking-tight uppercase md:px-6 md:text-base">
        <motion.span
          animate={phase === "exit" ? { y: -30, opacity: 0 } : undefined}
          className="w-1/2 truncate pr-4"
        >
          {profile.name}
        </motion.span>
        <motion.span
          animate={phase === "exit" ? { y: -30, opacity: 0 } : undefined}
          transition={{ delay: 0.04 }}
          className="font-mono tabular-nums"
        >
          {String(count).padStart(3, "0")}
        </motion.span>
      </div>

      <div className="absolute inset-x-0 top-5 flex justify-between px-5 font-mono text-[10px] tracking-widest text-black/45 uppercase md:px-6">
        <span>AliOS 26 — booting</span>
        <span>{profile.location}</span>
      </div>
      <p className="absolute bottom-5 left-5 font-mono text-[10px] tracking-widest text-black/40 uppercase md:left-6">
        Click to skip
      </p>

      <div className="pointer-events-none absolute bottom-[-2rem] left-1/2 h-[42vh] w-[min(26rem,80vw)] -translate-x-1/2">
        <AnimatePresence>
          {CARDS.filter((c) => count >= c.at).map((c, i) => (
            <motion.figure
              key={c.title}
              initial={{ opacity: 0, y: 80, rotate: c.rotate * 1.6, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, rotate: c.rotate, scale: 1 }}
              transition={{ type: "spring", stiffness: 140, damping: 18 }}
              style={{ x: c.offset, zIndex: i }}
              className="absolute inset-x-0 bottom-0 mx-auto h-44 w-[min(20rem,70vw)] overflow-hidden rounded-md shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)]"
            >
              <div className="absolute inset-0" style={{ backgroundImage: `linear-gradient(135deg, ${c.cover[0]}, ${c.cover[1]})` }} />
              <div className="bg-grid absolute inset-0 opacity-30 mix-blend-overlay" />
              <figcaption className="absolute inset-x-4 top-3 flex justify-between font-mono text-[10px] text-white/85">
                <span>N°{String(i + 1).padStart(3, "0")}</span>
                <span>{c.year}</span>
              </figcaption>
              <p className="absolute bottom-3 left-4 font-display text-2xl font-bold text-white">{c.title}</p>
            </motion.figure>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

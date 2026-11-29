"use client";

import { animate, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";
import { useOS } from "./os-store";

const BOOT_KEY = "booted";

/**
 * Boot screen: paper-white panel, title on the left, 000→100 counter in the middle,
 * then a wipe reveals the desktop. Shown once per session.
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
      transition={{ duration: reduce ? 0.2 : 0.8, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => phase === "exit" && finish()}
      className="fixed inset-0 z-[200] cursor-crosshair overflow-hidden bg-[#f3f2ee] text-[#111] select-none"
    >
      <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-baseline px-5 text-sm font-bold tracking-tight uppercase md:px-6 md:text-base">
        <motion.span
          animate={phase === "exit" ? { y: -10, opacity: 0 } : undefined}
          className="w-1/2 truncate pr-4"
        >
          Software Developer
        </motion.span>
        <motion.span
          animate={phase === "exit" ? { y: -10, opacity: 0 } : undefined}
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
    </motion.div>
  );
}

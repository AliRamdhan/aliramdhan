"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { HeroCanvas } from "@/components/three/HeroCanvas";
import { profile } from "@/data/portfolio";
import { BootLoader } from "./BootLoader";
import { DesktopIcons } from "./DesktopIcons";
import { Dock } from "./Dock";
import { MenuBar } from "./MenuBar";
import { OSProvider, useOS } from "./os-store";
import { Window } from "./Window";

export function Desktop() {
  return (
    <OSProvider>
      <DesktopShell />
    </OSProvider>
  );
}

const [firstName, ...restName] = profile.name.split(" ");

function DesktopShell() {
  const { windows, activeId, close, open, booted, settings } = useOS();
  const areaRef = useRef<HTMLDivElement>(null);
  const reduced = settings.motion === "reduced";

  // Greet desktop visitors with the About window once booted.
  useEffect(() => {
    if (booted && window.matchMedia("(min-width: 768px)").matches) open("about");
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only on boot
  }, [booted]);

  // Esc closes the focused window.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && activeId) close(activeId);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeId, close]);

  return (
    <MotionConfig reducedMotion={reduced ? "always" : "user"}>
      <div className="fixed inset-0 overflow-hidden bg-base-100">
        {/* Wallpaper */}
        <div className="absolute inset-0">
          <div
            aria-hidden
            className="bg-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,black,transparent)]"
          />
          {settings.wallpaper3d ? (
            <HeroCanvas forceReduced={reduced} />
          ) : (
            <div aria-hidden className="absolute top-1/2 left-1/2 size-[36rem] -translate-1/2 rounded-full bg-primary/20 blur-[120px]" />
          )}
        </div>

        <MenuBar />

        <main id="main" className="absolute inset-x-0 top-9 bottom-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={booted ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute right-5 bottom-28 left-5 md:right-10 md:left-auto md:text-right"
          >
            <p className="mb-3 font-mono text-[11px] tracking-[0.25em] text-base-content/55 uppercase">
              {profile.role} · {profile.location}
            </p>
            <h1 className="font-display text-[clamp(2.75rem,8vw,7.5rem)] leading-[0.88] font-bold tracking-tighter">
              {firstName}
              <br />
              <span className="text-gradient">{restName.join(" ")}</span>
            </h1>
            <p className="mt-4 text-sm text-base-content/60">
              Open an app to explore — or{" "}
              <Link href="/cv/" className="pointer-events-auto link link-hover text-base-content/80">
                read it as a page
              </Link>
              .
            </p>
          </motion.div>

          <div ref={areaRef} className="pointer-events-none absolute inset-0 isolate">
            <DesktopIcons />
            <AnimatePresence>
              {windows.map((win) => (
                <Window key={win.id} win={win} constraintsRef={areaRef} />
              ))}
            </AnimatePresence>
          </div>
        </main>

        <Dock />
        <BootLoader />
      </div>
    </MotionConfig>
  );
}

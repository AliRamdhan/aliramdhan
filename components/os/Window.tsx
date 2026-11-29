"use client";

import { motion, useDragControls, useMotionValue } from "motion/react";
import { useEffect } from "react";
import { LuMaximize2, LuMinus, LuX } from "react-icons/lu";
import { useIsMobile } from "@/lib/use-media";
import { apps } from "./apps";
import { type WindowState, useOS } from "./os-store";

type WindowProps = { win: WindowState; constraintsRef: React.RefObject<HTMLDivElement | null> };

export function Window({ win, constraintsRef }: WindowProps) {
  const { id } = win;
  const app = apps[id];
  const { close, focus, minimize, toggleMax, activeId } = useOS();
  const isMobile = useIsMobile();
  const controls = useDragControls();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const full = isMobile || win.maximized;
  const active = activeId === id;
  const { Component, icon: Icon } = app;

  // Snap back to the default spot when going full-size.
  useEffect(() => {
    if (full) {
      x.set(0);
      y.set(0);
    }
  }, [full, x, y]);

  const stop = (e: React.PointerEvent) => e.stopPropagation();

  return (
    <motion.section
      role="dialog"
      aria-label={app.title}
      drag={!full}
      dragListener={false}
      dragControls={controls}
      dragMomentum={false}
      dragElastic={0.04}
      dragConstraints={constraintsRef}
      onPointerDown={() => focus(id)}
      initial={{ opacity: 0, scale: 0.92, filter: "blur(6px)" }}
      animate={
        win.minimized
          ? { opacity: 0, scale: 0.4, filter: "blur(6px)" }
          : { opacity: 1, scale: 1, filter: "blur(0px)" }
      }
      exit={{ opacity: 0, scale: 0.92, filter: "blur(6px)" }}
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
      style={{
        x,
        y,
        zIndex: win.z,
        transformOrigin: win.minimized ? "50% 120%" : "50% 50%",
        ...(full
          ? {}
          : {
              left: `min(${app.pos.x}, calc(100% - ${app.size.w}px - 1rem))`,
              top: app.pos.y,
              width: `min(${app.size.w}px, calc(100% - 2rem))`,
              height: `min(${app.size.h}px, calc(100% - 7.5rem))`,
            }),
      }}
      className={`window-panel absolute flex flex-col overflow-hidden rounded-box ${
        full ? "inset-x-2 top-2 bottom-24 md:inset-x-3" : ""
      } ${win.minimized ? "pointer-events-none" : "pointer-events-auto"} ${active ? "shadow-2xl shadow-black/40" : "shadow-xl shadow-black/20"}`}
    >
      <header
        onPointerDown={(e) => !full && controls.start(e)}
        onDoubleClick={() => !isMobile && toggleMax(id)}
        className={`relative flex h-11 shrink-0 touch-none items-center border-b border-base-content/10 px-4 select-none ${
          full ? "" : "cursor-grab active:cursor-grabbing"
        } ${active ? "bg-base-content/[0.04]" : "opacity-80"}`}
      >
        <div className="group/lights z-10 flex items-center gap-2" onPointerDown={stop}>
          <button
            type="button"
            onClick={() => close(id)}
            aria-label={`Close ${app.title}`}
            className="flex size-3.5 items-center justify-center rounded-full bg-[#ff5f57] text-black/60"
          >
            <LuX className="size-2.5 opacity-0 group-hover/lights:opacity-100" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => minimize(id)}
            aria-label={`Minimize ${app.title}`}
            className="flex size-3.5 items-center justify-center rounded-full bg-[#febc2e] text-black/60"
          >
            <LuMinus className="size-2.5 opacity-0 group-hover/lights:opacity-100" aria-hidden />
          </button>
          {!isMobile ? (
            <button
              type="button"
              onClick={() => toggleMax(id)}
              aria-label={`${win.maximized ? "Restore" : "Maximize"} ${app.title}`}
              className="flex size-3.5 items-center justify-center rounded-full bg-[#28c840] text-black/60"
            >
              <LuMaximize2 className="size-2 opacity-0 group-hover/lights:opacity-100" aria-hidden />
            </button>
          ) : null}
        </div>
        <p className="pointer-events-none absolute inset-x-0 flex items-center justify-center gap-2 text-sm font-medium">
          <Icon className="size-4 text-base-content/60" aria-hidden />
          {app.title}
          <span className="font-mono text-xs text-base-content/40">.app</span>
        </p>
      </header>
      <div className="@container flex-1 overflow-y-auto overscroll-contain">
        <Component />
      </div>
    </motion.section>
  );
}

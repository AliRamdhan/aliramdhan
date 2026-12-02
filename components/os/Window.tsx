"use client";

import { type MotionValue, motion, useMotionTemplate, useMotionValue } from "motion/react";
import { useLayoutEffect, useMemo, useRef } from "react";
import { LuMaximize2, LuMinus, LuX } from "react-icons/lu";
import { useIsMobile } from "@/lib/use-media";
import { apps } from "./apps";
import { type WindowState, useOS } from "./os-store";
import {
  type Edge,
  type Rect,
  boundsOf,
  fitRect,
  initialRect,
  loadWindowSize,
  moveRect,
  resizeRect,
  saveWindowSize,
} from "./window-geometry";

type WindowProps = { win: WindowState; constraintsRef: React.RefObject<HTMLDivElement | null> };

type Frame = Record<keyof Rect, MotionValue<number>>;
const readFrame = (f: Frame): Rect => ({ x: f.x.get(), y: f.y.get(), w: f.w.get(), h: f.h.get() });
const writeFrame = (f: Frame, r: Rect) => {
  f.x.set(r.x);
  f.y.set(r.y);
  f.w.set(r.w);
  f.h.set(r.h);
};

const CURSORS: Record<Edge, string> = {
  n: "ns-resize",
  s: "ns-resize",
  e: "ew-resize",
  w: "ew-resize",
  ne: "nesw-resize",
  sw: "nesw-resize",
  nw: "nwse-resize",
  se: "nwse-resize",
};

// Edges straddle the border (5px out, 3px in); corners sit on top of them.
const HANDLES: { edge: Edge; className: string }[] = [
  { edge: "n", className: "inset-x-0 -top-[5px] h-2 cursor-ns-resize" },
  { edge: "s", className: "inset-x-0 -bottom-[5px] h-2 cursor-ns-resize" },
  { edge: "e", className: "inset-y-0 -right-[5px] w-2 cursor-ew-resize" },
  { edge: "w", className: "inset-y-0 -left-[5px] w-2 cursor-ew-resize" },
  { edge: "nw", className: "-top-[5px] -left-[5px] size-3.5 cursor-nwse-resize" },
  { edge: "ne", className: "-top-[5px] -right-[5px] size-3.5 cursor-nesw-resize" },
  { edge: "sw", className: "-bottom-[5px] -left-[5px] size-3.5 cursor-nesw-resize" },
  { edge: "se", className: "-right-[5px] -bottom-[5px] size-3.5 cursor-nwse-resize" },
];

export function Window({ win, constraintsRef }: WindowProps) {
  const { id } = win;
  const app = apps[id];
  const { close, focus, minimize, toggleMax, activeId, layoutEpoch } = useOS();
  const isMobile = useIsMobile();
  const full = isMobile || win.maximized;
  const active = activeId === id;
  const { Component, icon: Icon } = app;

  // Windowed frame in px, relative to the desktop area. Kept while maximized,
  // so restoring returns to the same size and spot.
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const w = useMotionValue(app.size.w);
  const h = useMotionValue(app.size.h);
  const frame = useMemo<Frame>(() => ({ x, y, w, h }), [x, y, w, h]);
  const frameVars = {
    "--win-x": useMotionTemplate`${x}px`,
    "--win-y": useMotionTemplate`${y}px`,
    "--win-w": useMotionTemplate`${w}px`,
    "--win-h": useMotionTemplate`${h}px`,
  };

  // Place the window the first time it is windowed (and after a size reset),
  // then keep it on screen as the browser resizes.
  const placedEpoch = useRef(-1);
  useLayoutEffect(() => {
    const area = constraintsRef.current;
    if (full || !area) return;
    if (placedEpoch.current !== layoutEpoch) {
      placedEpoch.current = layoutEpoch;
      writeFrame(frame, initialRect(app, loadWindowSize(id), boundsOf(area)));
    }
    const refit = () => writeFrame(frame, fitRect(readFrame(frame), boundsOf(area)));
    refit();
    window.addEventListener("resize", refit);
    return () => window.removeEventListener("resize", refit);
  }, [full, layoutEpoch, app, id, frame, constraintsRef]);

  // Drag the title bar to move, or an edge/corner to resize.
  function startGesture(e: React.PointerEvent<HTMLElement>, edge: Edge | "move") {
    const area = constraintsRef.current;
    if (full || e.button !== 0 || !area) return;
    e.preventDefault();
    const target = e.currentTarget;
    target.setPointerCapture(e.pointerId);
    const bounds = boundsOf(area);
    const start = readFrame(frame);
    const { clientX: px, clientY: py } = e;
    const root = document.documentElement.style;
    root.cursor = edge === "move" ? "grabbing" : CURSORS[edge];
    root.userSelect = "none";

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - px;
      const dy = ev.clientY - py;
      writeFrame(frame, edge === "move" ? moveRect(start, dx, dy, bounds) : resizeRect(start, edge, dx, dy, bounds));
    };
    const onEnd = () => {
      target.removeEventListener("pointermove", onMove);
      target.removeEventListener("pointerup", onEnd);
      target.removeEventListener("pointercancel", onEnd);
      root.cursor = "";
      root.userSelect = "";
      const size = { w: w.get(), h: h.get() };
      if (edge !== "move" && (size.w !== start.w || size.h !== start.h)) saveWindowSize(id, size);
    };
    target.addEventListener("pointermove", onMove);
    target.addEventListener("pointerup", onEnd);
    target.addEventListener("pointercancel", onEnd);
  }

  const stop = (e: React.PointerEvent) => e.stopPropagation();

  return (
    <motion.section
      role="dialog"
      aria-label={app.title}
      onPointerDown={() => focus(id)}
      initial={{ opacity: 0, scale: 0.98 }}
      animate={
        win.minimized
          ? { opacity: 0, scale: 0.96 }
          : { opacity: 1, scale: 1 }
      }
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      style={{
        ...frameVars,
        zIndex: win.z,
        transformOrigin: win.minimized ? "50% 120%" : "50% 50%",
      }}
      className={`window-panel absolute flex flex-col rounded-box ${
        full
          ? "inset-x-2 top-2 bottom-24 md:inset-x-3"
          : "top-(--win-y) left-(--win-x) h-(--win-h) w-(--win-w)"
      } ${win.minimized ? "pointer-events-none" : "pointer-events-auto"} ${active ? "shadow-xl shadow-black/30" : "shadow-lg shadow-black/15"}`}
    >
      <header
        onPointerDown={(e) => !full && startGesture(e, "move")}
        onDoubleClick={() => !isMobile && toggleMax(id)}
        className={`relative flex h-11 shrink-0 touch-none items-center rounded-t-box border-b border-base-content/10 px-4 select-none ${
          full ? "" : "cursor-grab active:cursor-grabbing"
        } ${active ? "bg-base-content/[0.04]" : "opacity-80"}`}
      >
        <div className="group/lights z-10 flex items-center gap-2" onPointerDown={stop}>
          <button
            type="button"
            onClick={() => close(id)}
            aria-label={`Close ${app.title}`}
            className="flex size-3.5 items-center justify-center rounded-full bg-base-content/25 text-base-content"
          >
            <LuX className="size-2.5 opacity-0 group-hover/lights:opacity-100" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => minimize(id)}
            aria-label={`Minimize ${app.title}`}
            className="flex size-3.5 items-center justify-center rounded-full bg-base-content/25 text-base-content"
          >
            <LuMinus className="size-2.5 opacity-0 group-hover/lights:opacity-100" aria-hidden />
          </button>
          {!isMobile ? (
            <button
              type="button"
              onClick={() => toggleMax(id)}
              aria-label={`${win.maximized ? "Restore" : "Maximize"} ${app.title}`}
              className="flex size-3.5 items-center justify-center rounded-full bg-base-content/25 text-base-content"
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
      <div className="@container flex-1 overflow-y-auto overscroll-contain rounded-b-box">
        <Component />
      </div>
      {!full && !win.minimized
        ? HANDLES.map(({ edge, className }) => (
            <div
              key={edge}
              aria-hidden
              onPointerDown={(e) => startGesture(e, edge)}
              className={`absolute z-20 touch-none ${className}`}
            />
          ))
        : null}
    </motion.section>
  );
}

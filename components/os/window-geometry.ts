import type { AppDef } from "./apps";
import type { AppId } from "./os-store";

/** Window frame in px, relative to the desktop area. */
export type Rect = { x: number; y: number; w: number; h: number };
export type Size = { w: number; h: number };
export type Bounds = { w: number; h: number };
export type Edge = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";

export const MIN_W = 320;
export const MIN_H = 220;
/** Room kept free above the dock when resizing (matches maximized `bottom-24`). */
const DOCK_RESERVE = 96;

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(v, hi));
const fraction = (pct: string) => parseFloat(pct) / 100;

export const boundsOf = (el: HTMLElement): Bounds => ({ w: el.clientWidth, h: el.clientHeight });

/** The app's default spot, sized from `saved` when the visitor resized it before. */
export function initialRect(app: AppDef, saved: Size | null, bounds: Bounds): Rect {
  const w = Math.max(Math.min(saved?.w ?? app.size.w, bounds.w - 32), Math.min(MIN_W, bounds.w));
  const h = Math.max(Math.min(saved?.h ?? app.size.h, bounds.h - 120), Math.min(MIN_H, bounds.h));
  const x = clamp(fraction(app.pos.x) * bounds.w, 0, bounds.w - w - 16);
  const y = clamp(fraction(app.pos.y) * bounds.h, 0, bounds.h - h);
  // Whole pixels keep edges and text crisp.
  return { x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h) };
}

/** Keeps the whole window inside the desktop. */
export function moveRect(start: Rect, dx: number, dy: number, bounds: Bounds): Rect {
  return {
    ...start,
    x: clamp(start.x + dx, 0, bounds.w - start.w),
    y: clamp(start.y + dy, 0, bounds.h - start.h),
  };
}

/** Moves the dragged edge(s); the opposite edges stay put. */
export function resizeRect(start: Rect, edge: Edge, dx: number, dy: number, bounds: Bounds): Rect {
  let { x, y, w, h } = start;
  const right = start.x + start.w;
  const bottom = start.y + start.h;

  if (edge.includes("e")) w = clamp(start.w + dx, MIN_W, bounds.w - start.x);
  if (edge.includes("w")) {
    x = clamp(start.x + dx, 0, right - MIN_W);
    w = right - x;
  }
  if (edge.includes("s")) {
    const maxBottom = Math.max(bounds.h - DOCK_RESERVE, bottom);
    h = clamp(start.h + dy, MIN_H, maxBottom - start.y);
  }
  if (edge.includes("n")) {
    y = clamp(start.y + dy, 0, bottom - MIN_H);
    h = bottom - y;
  }
  return { x, y, w, h };
}

/** Shrinks and shifts a window so it fits a (smaller) desktop. */
export function fitRect(rect: Rect, bounds: Bounds): Rect {
  const w = Math.min(rect.w, bounds.w);
  const h = Math.min(rect.h, bounds.h);
  return { w, h, x: clamp(rect.x, 0, bounds.w - w), y: clamp(rect.y, 0, bounds.h - h) };
}

// Sizes the visitor chose, kept across visits.
const SIZES_KEY = "alios-window-sizes";

function readSizes(): Partial<Record<AppId, Size>> {
  try {
    const saved = localStorage.getItem(SIZES_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {}; // corrupt or unavailable storage
  }
}

export function loadWindowSize(id: AppId): Size | null {
  const size = readSizes()[id];
  return size && Number.isFinite(size.w) && Number.isFinite(size.h) ? size : null;
}

export function saveWindowSize(id: AppId, size: Size) {
  try {
    localStorage.setItem(SIZES_KEY, JSON.stringify({ ...readSizes(), [id]: size }));
  } catch {
    /* storage unavailable */
  }
}

export function clearWindowSizes() {
  try {
    localStorage.removeItem(SIZES_KEY);
  } catch {
    /* storage unavailable */
  }
}

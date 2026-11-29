"use client";

import { type MotionValue, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import Link from "next/link";
import { useRef } from "react";
import { LuFileText } from "react-icons/lu";
import { useMediaQuery } from "@/lib/use-media";
import { appOrder, apps } from "./apps";
import { type AppId, useOS } from "./os-store";

const BASE = 46;
const MAX = 72;

export function Dock() {
  const { windows, activeId, open, minimize } = useOS();
  const mouseX = useMotionValue(Infinity);
  // Magnify only for precise pointers (mouse/trackpad).
  const magnify = useMediaQuery("(hover: hover) and (pointer: fine)");

  function onIcon(id: AppId) {
    const win = windows.find((w) => w.id === id);
    if (win && !win.minimized && activeId === id) minimize(id);
    else open(id);
  }

  return (
    <nav
      aria-label="Dock"
      className="pointer-events-none fixed inset-x-0 bottom-3 z-40 flex justify-center px-3"
    >
      <motion.ul
        onMouseMove={(e) => magnify && mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="dock-panel pointer-events-auto flex max-w-full items-end gap-2 max-md:overflow-x-auto rounded-[1.4rem] px-2.5 py-2"
      >
        {appOrder.map((id) => (
          <DockItem
            key={id}
            id={id}
            mouseX={mouseX}
            running={windows.some((w) => w.id === id)}
            onClick={() => onIcon(id)}
          />
        ))}
        <li aria-hidden className="mx-1 h-10 w-px self-center bg-base-content/15" />
        <li className="flex flex-col items-center">
          <Link
            href="/cv/"
            className="group relative flex size-[46px] items-center justify-center rounded-2xl bg-base-100 text-base-content/80 ring-1 ring-base-content/10 transition-transform hover:-translate-y-1"
            aria-label="Read as a page (CV)"
          >
            <LuFileText className="size-5" aria-hidden />
            <Tooltip label="CV.page" />
          </Link>
          <span className="mt-1 size-1" />
        </li>
      </motion.ul>
    </nav>
  );
}

function DockItem({
  id,
  mouseX,
  running,
  onClick,
}: {
  id: AppId;
  mouseX: MotionValue<number>;
  running: boolean;
  onClick: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const distance = useTransform(mouseX, (v) => {
    const rect = ref.current?.getBoundingClientRect();
    return rect ? v - (rect.left + rect.width / 2) : Infinity;
  });
  const size = useSpring(useTransform(distance, [-140, 0, 140], [BASE, MAX, BASE]), {
    stiffness: 400,
    damping: 28,
    mass: 0.2,
  });
  const app = apps[id];
  const Icon = app.icon;

  return (
    <li className="flex flex-col items-center">
      <motion.button
        ref={ref}
        type="button"
        onClick={onClick}
        aria-label={`Open ${app.title}`}
        style={{ width: size, height: size }}
        whileTap={{ scale: 0.9 }}
        className={`group relative flex items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md ${app.tint}`}
      >
        <Icon className="size-[45%]" aria-hidden />
        <Tooltip label={app.title} />
      </motion.button>
      <span
        aria-hidden
        className={`mt-1 size-1 rounded-full transition-colors ${running ? "bg-base-content/80" : "bg-transparent"}`}
      />
    </li>
  );
}

function Tooltip({ label }: { label: string }) {
  return (
    <span className="pointer-events-none absolute -top-9 left-1/2 hidden -translate-x-1/2 rounded-md bg-base-content px-2 py-1 text-xs whitespace-nowrap text-base-100 opacity-0 transition-opacity group-hover:opacity-100 md:block">
      {label}
    </span>
  );
}

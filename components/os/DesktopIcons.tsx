"use client";

import { motion } from "motion/react";
import { appOrder, apps } from "./apps";
import { useOS } from "./os-store";

export function DesktopIcons() {
  const { open, booted } = useOS();

  return (
    <ul
      aria-label="Apps"
      className="pointer-events-auto relative z-0 grid grid-cols-4 justify-items-center gap-x-2 gap-y-5 px-4 pt-6 md:absolute md:top-5 md:left-5 md:flex md:max-h-[calc(100%-8rem)] md:flex-col md:flex-wrap md:gap-1 md:p-0"
    >
      {appOrder.map((id, i) => {
        const app = apps[id];
        const Icon = app.icon;
        return (
          <motion.li
            key={id}
            initial={{ opacity: 0, y: 14 }}
            animate={booted ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.15 + i * 0.05, type: "spring", stiffness: 300, damping: 24 }}
          >
            <button
              type="button"
              onClick={() => open(id)}
              className="group flex w-20 flex-col items-center gap-1.5 rounded-xl p-2 transition-colors hover:bg-base-content/10 focus-visible:bg-base-content/10"
            >
              <span
                className={`flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition-transform group-hover:-translate-y-0.5 group-active:scale-95 ${app.tint}`}
              >
                <Icon className="size-6" aria-hidden />
              </span>
              <span className="text-xs font-medium [text-shadow:0_1px_6px_var(--color-base-100)]">{app.title}</span>
            </button>
          </motion.li>
        );
      })}
    </ul>
  );
}

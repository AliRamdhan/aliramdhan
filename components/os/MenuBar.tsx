"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { profile } from "@/data/portfolio";
import { apps } from "./apps";
import { useOS } from "./os-store";

function MenuClock() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: profile.timezone,
      weekday: "short",
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const tick = () => setNow(fmt.format(new Date()).replace(",", ""));
    tick();
    const t = window.setInterval(tick, 15_000);
    return () => window.clearInterval(t);
  }, []);
  return (
    <span className="font-mono text-xs tabular-nums">
      {now ?? "—"} <span className="text-base-content/50">{profile.timezoneLabel}</span>
    </span>
  );
}

export function MenuBar() {
  const { activeId, open } = useOS();
  const closeMenu = () => (document.activeElement as HTMLElement | null)?.blur();

  return (
    <header className="menubar-panel fixed inset-x-0 top-0 z-50 flex h-9 items-center justify-between px-2 text-sm md:px-4">
      <div className="flex items-center gap-1">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-xs gap-1.5 font-display text-sm font-bold">
            <span className="size-3 rounded-full bg-gradient-to-br from-primary to-secondary" aria-hidden />
            AliOS
          </div>
          <ul tabIndex={0} className="menu dropdown-content window-panel z-50 mt-2 w-56 rounded-box p-1.5 text-sm shadow-xl">
            <li>
              <button type="button" onClick={() => (open("about"), closeMenu())}>
                About {profile.shortName}
              </button>
            </li>
            <li>
              <Link href="/cv/">Read as a page</Link>
            </li>
            <li>
              <button type="button" onClick={() => (open("settings"), closeMenu())}>
                Settings…
              </button>
            </li>
          </ul>
        </div>
        <span className="hidden px-2 font-semibold sm:inline">{activeId ? apps[activeId].title : "Desktop"}</span>
        <nav aria-label="Quick open" className="hidden items-center lg:flex">
          {(["projects", "experience", "contact"] as const).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => open(id)}
              className="btn btn-ghost btn-xs font-normal text-base-content/70"
            >
              {apps[id].title}
            </button>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-2 md:gap-3">
        {profile.available ? (
          <span className="hidden items-center gap-1.5 text-xs text-base-content/70 md:flex">
            <span className="status status-success" /> Open to work
          </span>
        ) : null}
        <div className="[&_.btn]:btn-xs [&_svg]:size-4">
          <ThemeToggle />
        </div>
        <MenuClock />
      </div>
    </header>
  );
}

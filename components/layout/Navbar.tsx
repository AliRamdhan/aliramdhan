"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { LuArrowUpRight, LuMenu } from "react-icons/lu";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { navLinks, profile } from "@/data/portfolio";

function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      // A section counts as active while it crosses the middle of the viewport.
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

const ids = navLinks.map((l) => l.id);

export function Navbar() {
  const active = useActiveSection(ids);
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  const closeMenu = () => (document.activeElement as HTMLElement | null)?.blur();

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6">
      <nav
        aria-label="Main"
        className={`navbar mx-auto max-w-6xl rounded-full px-3 transition-all duration-500 md:px-5 ${
          scrolled ? "glass-panel shadow-lg shadow-black/10" : "border border-transparent"
        }`}
      >
        <div className="navbar-start">
          <a href="#top" className="group flex items-center gap-2 font-display text-lg font-semibold">
            <span className="relative flex size-7 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-xs font-bold text-primary-content transition-transform group-hover:rotate-12">
              {profile.name.charAt(0)}
            </span>
            <span>
              {profile.shortName}
              <span className="text-gradient">.dev</span>
            </span>
          </a>
        </div>

        <div className="navbar-center hidden md:flex">
          <ul className="flex items-center gap-1 text-sm">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id} className="relative">
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative z-10 block rounded-full px-4 py-2 transition-colors ${
                      isActive ? "text-base-content" : "text-base-content/60 hover:text-base-content"
                    }`}
                  >
                    {link.label}
                  </a>
                  {isActive ? (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-base-content/10"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  ) : null}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="navbar-end gap-1">
          <ThemeToggle />
          <a href="#contact" className="btn btn-primary btn-sm hidden rounded-full sm:inline-flex">
            Let&apos;s talk <LuArrowUpRight className="size-4" aria-hidden />
          </a>
          <div className="dropdown dropdown-end md:hidden">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle" aria-label="Open menu">
              <LuMenu className="size-5" aria-hidden />
            </div>
            <ul
              tabIndex={0}
              className="menu dropdown-content glass-panel z-50 mt-3 w-56 rounded-box p-2 shadow-xl"
            >
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={closeMenu}
                    className={active === link.id ? "menu-active" : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}

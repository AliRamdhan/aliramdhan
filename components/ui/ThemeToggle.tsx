"use client";

import { LuMoon, LuSun } from "react-icons/lu";
import { DARK_THEME, LIGHT_THEME, setTheme, useTheme } from "@/lib/theme";

export function ThemeToggle() {
  const isLight = useTheme() === LIGHT_THEME;

  return (
    <label className="btn btn-ghost btn-circle swap swap-rotate" aria-label="Toggle light and dark theme">
      <input
        type="checkbox"
        checked={isLight}
        onChange={() => setTheme(isLight ? DARK_THEME : LIGHT_THEME)}
      />
      <LuMoon className="swap-off size-5" aria-hidden />
      <LuSun className="swap-on size-5" aria-hidden />
    </label>
  );
}

"use client";

import { useSyncExternalStore } from "react";

export const DARK_THEME = "cosmic";
export const LIGHT_THEME = "nebula";
export type ThemeName = typeof DARK_THEME | typeof LIGHT_THEME;

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

// Light is the default; dark only when explicitly chosen.
const getTheme = (): ThemeName =>
  document.documentElement.getAttribute("data-theme") === DARK_THEME ? DARK_THEME : LIGHT_THEME;
const getServerTheme = (): ThemeName => LIGHT_THEME;

/** Current daisyUI theme, kept in sync with <html data-theme>. */
export function useTheme(): ThemeName {
  return useSyncExternalStore(subscribe, getTheme, getServerTheme);
}

export function setTheme(theme: ThemeName) {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem("theme", theme);
  } catch {
    /* storage unavailable — theme still applies for this visit */
  }
}

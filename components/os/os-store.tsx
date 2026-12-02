"use client";

import { createContext, use, useCallback, useEffect, useMemo, useReducer, useState } from "react";
import { clearWindowSizes } from "./window-geometry";

export type AppId = "about" | "projects" | "experience" | "stack" | "education" | "contact" | "settings";

export type WindowState = { id: AppId; z: number; minimized: boolean; maximized: boolean };

type State = { windows: WindowState[]; z: number };
type Action =
  | { type: "open" | "close" | "focus" | "minimize" | "toggleMax"; id: AppId }
  | { type: "closeAll" };

function reducer(state: State, action: Action): State {
  if (action.type === "closeAll") return { ...state, windows: [] };
  const { id } = action;
  const existing = state.windows.find((w) => w.id === id);
  const z = state.z + 1;
  const update = (patch: Partial<WindowState>) => ({
    z,
    windows: state.windows.map((w) => (w.id === id ? { ...w, ...patch } : w)),
  });

  switch (action.type) {
    case "open":
      if (existing) return update({ z, minimized: false });
      return { z, windows: [...state.windows, { id, z, minimized: false, maximized: false }] };
    case "focus":
      if (!existing || existing.z === state.z) return state;
      return update({ z });
    case "close":
      return { ...state, windows: state.windows.filter((w) => w.id !== id) };
    case "minimize":
      return { ...state, windows: state.windows.map((w) => (w.id === id ? { ...w, minimized: true } : w)) };
    case "toggleMax":
      return update({ z, maximized: !existing?.maximized });
  }
}

export type Settings = { motion: "full" | "reduced"; wallpaper3d: boolean };
const DEFAULT_SETTINGS: Settings = { motion: "full", wallpaper3d: true };
const SETTINGS_KEY = "alios-settings";

type OSContextValue = {
  windows: WindowState[];
  /** Topmost visible window, if any. */
  activeId: AppId | null;
  open: (id: AppId) => void;
  close: (id: AppId) => void;
  focus: (id: AppId) => void;
  minimize: (id: AppId) => void;
  toggleMax: (id: AppId) => void;
  closeAll: () => void;
  settings: Settings;
  updateSettings: (patch: Partial<Settings>) => void;
  booted: boolean;
  setBooted: (booted: boolean) => void;
  /** Bumped when saved window sizes are reset; open windows re-place themselves. */
  layoutEpoch: number;
  resetWindowSizes: () => void;
};

const OSContext = createContext<OSContextValue | null>(null);

export function OSProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { windows: [], z: 10 });
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [booted, setBooted] = useState(false);
  const [layoutEpoch, setLayoutEpoch] = useState(0);

  // Load saved settings after hydration.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(SETTINGS_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from storage
      if (saved) setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(saved) });
    } catch {
      /* ignore corrupt or unavailable storage */
    }
  }, []);

  const updateSettings = useCallback((patch: Partial<Settings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
      } catch {
        /* storage unavailable */
      }
      return next;
    });
  }, []);

  const value = useMemo<OSContextValue>(() => {
    const visible = state.windows.filter((w) => !w.minimized);
    const top = visible.reduce<WindowState | null>((a, w) => (!a || w.z > a.z ? w : a), null);
    return {
      windows: state.windows,
      activeId: top?.id ?? null,
      open: (id) => dispatch({ type: "open", id }),
      close: (id) => dispatch({ type: "close", id }),
      focus: (id) => dispatch({ type: "focus", id }),
      minimize: (id) => dispatch({ type: "minimize", id }),
      toggleMax: (id) => dispatch({ type: "toggleMax", id }),
      closeAll: () => dispatch({ type: "closeAll" }),
      settings,
      updateSettings,
      booted,
      setBooted,
      layoutEpoch,
      resetWindowSizes: () => {
        clearWindowSizes();
        setLayoutEpoch((n) => n + 1);
      },
    };
  }, [state.windows, settings, updateSettings, booted, layoutEpoch]);

  return <OSContext value={value}>{children}</OSContext>;
}

export function useOS() {
  const ctx = use(OSContext);
  if (!ctx) throw new Error("useOS must be used inside <OSProvider>");
  return ctx;
}

"use client";

import { DARK_THEME, LIGHT_THEME, setTheme, useTheme } from "@/lib/theme";
import { useOS } from "../os-store";

function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
      <span className="text-sm font-medium">{label}</span>
      <div role="radiogroup" aria-label={label} className="join">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={value === o.value}
            onClick={() => onChange(o.value)}
            className={`btn join-item btn-sm ${value === o.value ? "btn-primary" : "btn-ghost border-base-content/15"}`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function SettingsApp() {
  const theme = useTheme();
  const { settings, updateSettings, closeAll, resetWindowSizes } = useOS();

  function replayBoot() {
    try {
      sessionStorage.removeItem("booted");
    } catch {
      /* ignore */
    }
    window.location.reload();
  }

  return (
    <div className="space-y-6 p-5 md:p-7">
      <section className="divide-y divide-base-content/10 rounded-box border border-base-content/10 bg-base-200/40">
        <Segmented
          label="Mood"
          value={theme}
          options={[
            { value: DARK_THEME, label: "Dark" },
            { value: LIGHT_THEME, label: "Light" },
          ]}
          onChange={setTheme}
        />
        <Segmented
          label="Motion"
          value={settings.motion}
          options={[
            { value: "full", label: "Full" },
            { value: "reduced", label: "Reduced" },
          ]}
          onChange={(motion) => updateSettings({ motion })}
        />
        <label className="flex items-center justify-between gap-3 px-5 py-4">
          <span className="text-sm font-medium">3D wallpaper</span>
          <input
            type="checkbox"
            className="toggle toggle-primary"
            checked={settings.wallpaper3d}
            onChange={(e) => updateSettings({ wallpaper3d: e.target.checked })}
          />
        </label>
      </section>

      <section className="flex flex-wrap gap-2">
        <button type="button" onClick={closeAll} className="btn btn-ghost btn-sm rounded-full border-base-content/15">
          Close all windows
        </button>
        <button type="button" onClick={resetWindowSizes} className="btn btn-ghost btn-sm rounded-full border-base-content/15">
          Reset window sizes
        </button>
        <button type="button" onClick={replayBoot} className="btn btn-ghost btn-sm rounded-full border-base-content/15">
          Replay boot screen
        </button>
      </section>

      <p className="font-mono text-xs leading-relaxed text-base-content/50">
        AliOS 26 — built with Next.js, Tailwind, daisyUI, Motion and Three.js. Static export on GitHub Pages.
      </p>
    </div>
  );
}

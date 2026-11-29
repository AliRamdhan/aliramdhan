"use client";

import { LuArrowUpRight, LuLanguages, LuMapPin } from "react-icons/lu";
import { profile, stats } from "@/data/portfolio";
import { useOS } from "../os-store";

export function AboutApp() {
  const { open } = useOS();
  const initials = profile.name
    .split(" ")
    .map((p) => p[0])
    .join("");

  return (
    <div className="space-y-8 p-6 md:p-8">
      <header className="flex flex-wrap items-center gap-5">
        <div className="flex size-20 items-center justify-center rounded-3xl bg-gradient-to-br from-primary to-secondary font-display text-2xl font-bold text-primary-content shadow-lg shadow-primary/30">
          {initials}
        </div>
        <div className="min-w-0">
          <h2 className="font-display text-3xl leading-tight font-bold tracking-tight">{profile.name}</h2>
          <p className="text-base-content/70">{profile.role}</p>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
            {profile.available ? (
              <span className="badge badge-sm gap-1.5 border-success/30 bg-success/10 text-success">
                <span className="status status-success" /> Open to opportunities
              </span>
            ) : null}
            <span className="badge badge-sm gap-1 border-base-content/10 bg-base-200">
              <LuMapPin className="size-3" aria-hidden /> {profile.location}
            </span>
            <span className="badge badge-sm gap-1 border-base-content/10 bg-base-200">
              <LuLanguages className="size-3" aria-hidden /> {profile.languages.join(" · ")}
            </span>
          </div>
        </div>
      </header>

      <div className="space-y-4 leading-relaxed text-base-content/80">
        <p className="text-pretty">{profile.summary}</p>
        <p className="text-pretty">{profile.strengths}</p>
      </div>

      <ul className="grid grid-cols-2 gap-3 @2xl:grid-cols-4">
        {stats.map((s) => (
          <li key={s.label} className="rounded-box border border-base-content/10 bg-base-200/60 p-4">
            <p className="text-gradient font-display text-3xl font-bold">{s.value}</p>
            <p className="mt-1 text-xs leading-snug text-base-content/60">{s.label}</p>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => open("projects")} className="btn btn-primary btn-sm rounded-full">
          Open Projects <LuArrowUpRight className="size-4" aria-hidden />
        </button>
        <button type="button" onClick={() => open("experience")} className="btn btn-ghost btn-sm rounded-full border-base-content/15">
          Experience
        </button>
        <button type="button" onClick={() => open("contact")} className="btn btn-ghost btn-sm rounded-full border-base-content/15">
          Contact
        </button>
      </div>
    </div>
  );
}

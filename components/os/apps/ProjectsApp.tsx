"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { type Project, projects } from "@/data/portfolio";

const num = (i: number) => `N°${String(i + 1).padStart(3, "0")}`;

export function ProjectsApp() {
  const [selected, setSelected] = useState(0);

  return (
    <div className="grid h-full @2xl:grid-cols-[minmax(240px,300px)_1fr]">
      <ol className="divide-y divide-base-content/10 border-base-content/10 @2xl:overflow-y-auto @2xl:border-r">
        {projects.map((p, i) => {
          const active = i === selected;
          return (
            <li key={p.title}>
              <button
                type="button"
                onClick={() => setSelected(i)}
                aria-expanded={active}
                className={`group grid w-full grid-cols-[auto_1fr_auto] items-baseline gap-x-3 px-5 py-3.5 text-left transition-colors ${
                  active ? "bg-base-content/10" : "hover:bg-base-content/5"
                }`}
              >
                <span className="font-mono text-[11px] text-base-content/45">{num(i)}</span>
                <span className={`truncate font-display font-semibold ${active ? "underline underline-offset-4" : ""}`}>{p.title}</span>
                <span className="font-mono text-[11px] text-base-content/45">{p.year}</span>
                <span />
                <span className="col-span-2 truncate text-xs text-base-content/55">
                  {p.kind} · {p.org}
                </span>
              </button>
              {/* Narrow windows: detail expands inline under the row. */}
              <AnimatePresence initial={false}>
                {active ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden @2xl:hidden"
                  >
                    <ProjectDetail project={p} index={i} />
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </li>
          );
        })}
      </ol>

      <div className="hidden overflow-y-auto @2xl:block">
        <AnimatePresence mode="wait">
          <motion.div
            key={selected}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <ProjectDetail project={projects[selected]} index={selected} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function ProjectDetail({ project, index }: { project: Project; index: number }) {
  const [from, to] = project.cover;
  return (
    <article className="p-5 @2xl:p-7">
      <div
        className="relative mb-6 h-40 overflow-hidden rounded-box grayscale @2xl:h-52"
        style={{ backgroundImage: `linear-gradient(135deg, ${from}, ${to})` }}
      >
        <div aria-hidden className="bg-grid absolute inset-0 opacity-40 mix-blend-overlay" />
        <span className="absolute top-4 left-5 font-mono text-xs text-white/80">{num(index)}</span>
        <span className="absolute right-5 bottom-3 font-display text-5xl font-bold tracking-tight text-white/90 @2xl:text-6xl">
          {project.title}
        </span>
      </div>
      <p className="font-mono text-[11px] tracking-[0.2em] text-secondary uppercase">
        {project.kind} · {project.year}
      </p>
      <h3 className="mt-1 font-display text-2xl font-bold">{project.title}</h3>
      <p className="text-sm text-base-content/55">{project.org}</p>
      <p className="mt-4 leading-relaxed text-base-content/80">{project.summary}</p>
      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-base-content/75">
        {project.highlights.map((h) => (
          <li key={h} className="flex gap-3">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
            {h}
          </li>
        ))}
      </ul>
      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech used">
        {project.tags.map((t) => (
          <li key={t} className="badge badge-sm border-base-content/10 bg-base-300/60">
            {t}
          </li>
        ))}
      </ul>
    </article>
  );
}

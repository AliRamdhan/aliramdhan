"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { LuArrowUpRight } from "react-icons/lu";
import { SiGithub } from "react-icons/si";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { type Project, projectCategories, projects, socials } from "@/data/portfolio";

type Category = (typeof projectCategories)[number];

const github = socials.find((s) => s.label === "GitHub")?.href;

export function Projects() {
  const [category, setCategory] = useState<Category>("All");
  const visible = category === "All" ? projects : projects.filter((p) => p.category === category);

  return (
    <section id="work" className="relative mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <SectionHeading
        index="02"
        label="Selected work"
        title={
          <>
            Things I&apos;ve <span className="text-gradient">designed &amp; shipped</span>.
          </>
        }
        description="A few projects across product, backend and open source. Each one taught me something I still use."
      />

      <div role="tablist" aria-label="Filter projects" className="tabs tabs-box mb-10 w-fit bg-base-200/70">
        {projectCategories.map((c) => (
          <button
            key={c}
            role="tab"
            type="button"
            aria-selected={category === c}
            className={`tab rounded-full ${category === c ? "tab-active" : ""}`}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <motion.ul layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => (
            <motion.li
              key={project.title}
              layout
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard project={project} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {github ? (
        <div className="mt-12 flex justify-center">
          <a href={github} target="_blank" rel="noreferrer" className="btn btn-outline rounded-full px-6">
            <SiGithub className="size-4" aria-hidden /> More on GitHub
          </a>
        </div>
      ) : null}
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const [from, to] = project.cover;

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="glass-panel group flex h-full flex-col overflow-hidden rounded-box transition-colors hover:border-primary/40"
    >
      <div
        className="relative h-44 overflow-hidden"
        style={{ backgroundImage: `linear-gradient(135deg, ${from}, ${to})` }}
      >
        <div aria-hidden className="bg-grid absolute inset-0 opacity-40 mix-blend-overlay" />
        <div
          aria-hidden
          className="absolute -right-10 -bottom-16 size-48 rounded-full bg-white/25 blur-2xl transition-transform duration-700 group-hover:scale-125"
        />
        <span
          aria-hidden
          className="absolute bottom-3 left-5 font-display text-7xl font-bold text-white/90 drop-shadow-sm transition-transform duration-500 group-hover:-translate-y-1"
        >
          {project.title.charAt(0)}
        </span>
        <span className="badge badge-sm absolute top-4 right-4 border-white/30 bg-black/25 text-white backdrop-blur">
          {project.year}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="mb-2 font-mono text-[11px] tracking-[0.2em] text-secondary uppercase">{project.category}</p>
        <h3 className="font-display text-xl font-semibold">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-base-content/70">{project.summary}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech used">
          {project.tags.map((tag) => (
            <li key={tag} className="badge badge-sm border-base-content/10 bg-base-300/60">
              {tag}
            </li>
          ))}
        </ul>

        {project.repo || project.live ? (
          <div className="mt-5 flex gap-2 border-t border-base-content/10 pt-4">
            {project.repo ? (
              <a href={project.repo} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm rounded-full">
                <SiGithub className="size-4" aria-hidden /> Code
              </a>
            ) : null}
            {project.live ? (
              <a href={project.live} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm rounded-full">
                Live <LuArrowUpRight className="size-4" aria-hidden />
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </motion.article>
  );
}

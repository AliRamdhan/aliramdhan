import type { Metadata } from "next";
import Link from "next/link";
import { LuArrowLeft } from "react-icons/lu";
import {
  achievements,
  education,
  experience,
  organisation,
  profile,
  projects,
  site,
  socials,
  stack,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: `CV — ${profile.name}`,
  description: site.description,
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-base-content/15 py-10 md:grid-cols-[180px_1fr] md:gap-10">
      <h2 className="font-mono text-xs tracking-[0.2em] text-base-content/50 uppercase">{title}</h2>
      <div className="space-y-8">{children}</div>
    </section>
  );
}

/** The whole portfolio as one plain, readable (and printable) page. */
export default function CvPage() {
  return (
    <main id="main" className="mx-auto max-w-4xl px-5 py-10 md:px-8 md:py-16">
      <Link href="/" className="btn btn-ghost btn-sm mb-10 rounded-full border-base-content/15 print:hidden">
        <LuArrowLeft className="size-4" aria-hidden /> Back to AliOS
      </Link>

      <header className="pb-10">
        <h1 className="font-display text-5xl leading-none font-bold tracking-tight md:text-7xl">{profile.name}</h1>
        <p className="mt-3 text-lg text-base-content/70">
          {profile.role} · {profile.location}
        </p>
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} className="link link-hover" target={s.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                {s.handle}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-3xl leading-relaxed text-base-content/80">{profile.summary}</p>
        <p className="mt-3 max-w-3xl leading-relaxed text-base-content/80">{profile.strengths}</p>
      </header>

      <Section title="Experience">
        {experience.map((r) => (
          <article key={`${r.company}-${r.period}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-lg font-semibold">
                {r.title} — {r.company}
              </h3>
              <span className="font-mono text-xs text-base-content/55">{r.period}</span>
            </div>
            <p className="text-sm text-base-content/55">{r.location}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-base-content/80">
              {r.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </article>
        ))}
      </Section>

      <Section title="Selected Projects">
        {projects.map((p) => (
          <article key={p.title}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-lg font-semibold">{p.title}</h3>
              <span className="font-mono text-xs text-base-content/55">{p.year}</span>
            </div>
            <p className="text-sm text-base-content/55">
              {p.org} · {p.tags.join(", ")}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-base-content/80">{p.summary}</p>
          </article>
        ))}
      </Section>

      <Section title="Skills">
        {stack.map((g) => (
          <p key={g.title} className="text-sm leading-relaxed">
            <span className="font-semibold">{g.title}: </span>
            <span className="text-base-content/80">{g.items.map((i) => i.name).join(" · ")}</span>
          </p>
        ))}
        <p className="text-sm">
          <span className="font-semibold">Languages: </span>
          <span className="text-base-content/80">{profile.languages.join(" · ")}</span>
        </p>
      </Section>

      <Section title="Education">
        {education.map((e) => (
          <article key={e.school}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-lg font-semibold">{e.school}</h3>
              <span className="font-mono text-xs text-base-content/55">{e.period}</span>
            </div>
            <p className="text-sm text-base-content/55">{e.degree}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-base-content/80">
              {e.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </article>
        ))}
        <article>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-lg font-semibold">
              {organisation.title} — {organisation.org}
            </h3>
            <span className="font-mono text-xs text-base-content/55">{organisation.period}</span>
          </div>
          <p className="mt-2 text-sm text-base-content/80">{organisation.body}</p>
        </article>
      </Section>

      <Section title="Achievements">
        <ul className="space-y-2 text-sm">
          {achievements.map((a) => (
            <li key={a.title} className="flex gap-4">
              <span className="w-10 shrink-0 font-mono text-base-content/55">{a.year}</span>
              {a.title}
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}

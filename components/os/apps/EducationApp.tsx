import { LuTrophy } from "react-icons/lu";
import { achievements, education, organisation } from "@/data/portfolio";

export function EducationApp() {
  return (
    <div className="space-y-8 p-5 md:p-7">
      <section className="space-y-3">
        <h3 className="font-mono text-[11px] tracking-[0.2em] text-base-content/50 uppercase">Education</h3>
        {education.map((e) => (
          <article key={e.school} className="rounded-box border border-base-content/10 bg-base-200/50 p-5">
            <p className="font-mono text-[11px] text-secondary">{e.period}</p>
            <h4 className="mt-1 font-display text-lg font-semibold">{e.school}</h4>
            <p className="text-sm text-base-content/60">
              {e.degree} · {e.location}
            </p>
            <ul className="mt-3 space-y-1.5 text-sm text-base-content/75">
              {e.notes.map((n) => (
                <li key={n} className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                  {n}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section>
        <h3 className="mb-3 font-mono text-[11px] tracking-[0.2em] text-base-content/50 uppercase">Organisation</h3>
        <article className="rounded-box border border-base-content/10 bg-base-200/50 p-5">
          <p className="font-mono text-[11px] text-secondary">{organisation.period}</p>
          <h4 className="mt-1 font-display text-lg font-semibold">{organisation.title}</h4>
          <p className="text-sm text-base-content/60">{organisation.org}</p>
          <p className="mt-3 text-sm text-base-content/75">{organisation.body}</p>
        </article>
      </section>

      <section>
        <h3 className="mb-3 font-mono text-[11px] tracking-[0.2em] text-base-content/50 uppercase">Achievements</h3>
        <ul className="divide-y divide-base-content/10 rounded-box border border-base-content/10">
          {achievements.map((a) => (
            <li key={a.title} className="flex items-center gap-4 px-5 py-3 text-sm">
              <LuTrophy className="size-4 shrink-0 text-base-content/60" aria-hidden />
              <span className="flex-1">{a.title}</span>
              <span className="font-mono text-xs text-base-content/50">{a.year}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

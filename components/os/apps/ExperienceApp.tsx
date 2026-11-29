import { experience } from "@/data/portfolio";

export function ExperienceApp() {
  return (
    <div className="p-5 md:p-7">
      <p className="mb-5 font-mono text-xs text-base-content/50">
        {experience.length} roles · tap a role to expand
      </p>
      <ol className="relative space-y-3 border-l border-base-content/15 pl-6">
        {experience.map((role, i) => (
          <li key={`${role.company}-${role.period}`} className="relative">
            <span
              aria-hidden
              className={`absolute top-5 -left-[31px] size-3 rounded-full ring-4 ${
                i === 0 ? "bg-success ring-success/20" : "bg-gradient-to-br from-primary to-secondary ring-primary/15"
              }`}
            />
            <details className="collapse collapse-arrow rounded-box border border-base-content/10 bg-base-200/50" open={i === 0}>
              <summary className="collapse-title pe-12">
                <span className="block font-mono text-[11px] tracking-wider text-secondary">{role.period}</span>
                <span className="mt-0.5 block font-display text-base font-semibold">{role.title}</span>
                <span className="block text-sm text-base-content/60">
                  {role.company} · {role.location}
                </span>
              </summary>
              <div className="collapse-content">
                <ul className="space-y-2 text-sm leading-relaxed text-base-content/75">
                  {role.highlights.map((h) => (
                    <li key={h} className="flex gap-3">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          </li>
        ))}
      </ol>
    </div>
  );
}

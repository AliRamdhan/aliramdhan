import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/data/portfolio";

export function Experience() {
  return (
    <section id="journey" className="relative mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            index="04"
            label="Journey"
            title={
              <>
                Where I&apos;ve <span className="text-gradient">grown</span>.
              </>
            }
            description="Roles, teams and lessons so far. Tap a role to see what I worked on."
          />
        </div>

        <ul className="timeline timeline-vertical timeline-compact timeline-snap-icon">
          {experience.map((role, i) => (
            <li key={`${role.company}-${role.period}`}>
              {i > 0 ? <hr className="bg-base-content/15" /> : null}
              <div className="timeline-middle">
                <span className="block size-3.5 rounded-full bg-gradient-to-br from-primary to-secondary ring-4 ring-primary/20" />
              </div>
              <div className="timeline-end mb-8 w-full pl-2">
                <Reveal delay={i * 0.05}>
                  <details className="collapse collapse-arrow glass-panel rounded-box" open={i === 0}>
                    <summary className="collapse-title pe-12">
                      <p className="font-mono text-xs tracking-wider text-secondary">{role.period}</p>
                      <h3 className="mt-1 font-display text-lg font-semibold">{role.title}</h3>
                      <p className="text-sm text-base-content/60">
                        {role.company} · {role.location}
                      </p>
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
                </Reveal>
              </div>
              {i < experience.length - 1 ? <hr className="bg-base-content/15" /> : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

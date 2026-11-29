import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { approach } from "@/data/portfolio";

export function Approach() {
  const total = String(approach.length).padStart(2, "0");

  return (
    <section id="approach" className="relative mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <SectionHeading
        index="05"
        label="How I work"
        title={
          <>
            Principles that keep projects <span className="text-gradient">on track</span>.
          </>
        }
      />
      <ol className="grid gap-5 md:grid-cols-3">
        {approach.map((step, i) => (
          <li key={step.title}>
            <Reveal
              delay={i * 0.1}
              className="glass-panel group relative h-full overflow-hidden rounded-box p-7 transition-colors hover:border-primary/40"
            >
              <div
                aria-hidden
                className="absolute -top-20 -right-20 size-48 rounded-full bg-primary/10 blur-3xl transition-opacity duration-500 group-hover:bg-secondary/20"
              />
              <p className="font-mono text-xs text-base-content/50">
                {String(i + 1).padStart(2, "0")} / {total}
              </p>
              <p className="text-gradient mt-6 font-display text-6xl font-bold" aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 font-display text-xl font-semibold">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-base-content/70">{step.body}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

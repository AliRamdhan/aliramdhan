import { LuClock, LuMapPin } from "react-icons/lu";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { about, profile } from "@/data/portfolio";

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <SectionHeading
        index="01"
        label="About"
        title={
          <>
            Engineer by trade, <span className="text-gradient">craftsman</span> by habit.
          </>
        }
      />

      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <Reveal className="space-y-5 text-lg leading-relaxed text-base-content/80">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="text-pretty">
              {p}
            </p>
          ))}
          <div className="flex flex-wrap gap-2 pt-2">
            <span className="badge badge-lg gap-2 border-base-content/10 bg-base-200">
              <LuMapPin className="size-4 text-secondary" aria-hidden /> {profile.location}
            </span>
            <span className="badge badge-lg gap-2 border-base-content/10 bg-base-200">
              <LuClock className="size-4 text-secondary" aria-hidden /> {profile.timezoneLabel} (
              {profile.timezone.split("/")[1]})
            </span>
          </div>
        </Reveal>

        <ul className="grid grid-cols-2 gap-4">
          {about.stats.map((stat, i) => (
            <li key={stat.label}>
              <Reveal delay={i * 0.08} className="glass-panel group h-full rounded-box p-6 transition-colors hover:border-primary/40">
                <p className="text-gradient font-display text-4xl font-bold md:text-5xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-3 text-sm text-base-content/65">{stat.label}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

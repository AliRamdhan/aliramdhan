import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { stack } from "@/data/portfolio";

export function Stack() {
  return (
    <section id="stack" className="relative mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <SectionHeading
        index="03"
        label="Stack"
        title={
          <>
            The <span className="text-gradient">toolbox</span> I reach for.
          </>
        }
        description="Tools I use in production and enjoy working with. I pick what fits the problem, not the hype."
      />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {stack.map((group, i) => (
          <Reveal
            key={group.title}
            delay={(i % 3) * 0.08}
            // First two groups take half the row on large screens, the rest a third.
            className={`glass-panel rounded-box p-6 ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}
          >
            <div className="mb-5 flex items-baseline justify-between gap-4">
              <h3 className="font-display text-lg font-semibold">{group.title}</h3>
              <p className="text-right text-xs text-base-content/55">{group.blurb}</p>
            </div>
            <ul className="flex flex-wrap gap-2">
              {group.items.map(({ name, icon: Icon }) => (
                <li
                  key={name}
                  className="group flex items-center gap-2 rounded-field border border-base-content/10 bg-base-100/50 px-3 py-2 text-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/10"
                >
                  <Icon className="size-4 text-base-content/60 transition-colors group-hover:text-primary" aria-hidden />
                  {name}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

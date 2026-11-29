import { Marquee } from "@/components/ui/Marquee";
import { marquee, marqueeTech } from "@/data/portfolio";

export function TechMarquee() {
  return (
    <div className="relative border-y border-base-content/10 bg-base-200/40 py-6" aria-label="Technologies and values">
      <Marquee duration={45}>
        {marqueeTech.map(({ name, icon: Icon }) => (
          <span key={name} className="mx-7 flex items-center gap-3 text-base-content/70">
            <Icon className="size-6" aria-hidden />
            <span className="font-display text-lg font-medium whitespace-nowrap">{name}</span>
          </span>
        ))}
      </Marquee>
      <Marquee duration={60} reverse className="mt-4">
        {marquee.map((phrase) => (
          <span key={phrase} className="mx-6 flex items-center gap-6 whitespace-nowrap">
            <span className="font-mono text-xs tracking-[0.25em] text-base-content/50 uppercase">{phrase}</span>
            <span className="text-gradient text-sm" aria-hidden>
              ✦
            </span>
          </span>
        ))}
      </Marquee>
    </div>
  );
}

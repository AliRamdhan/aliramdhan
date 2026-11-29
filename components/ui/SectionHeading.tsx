import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: React.ReactNode;
  description?: string;
};

export function SectionHeading({ index, label, title, description }: SectionHeadingProps) {
  return (
    <Reveal className="mb-12 max-w-3xl md:mb-16">
      <p className="mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.25em] text-secondary uppercase">
        <span className="text-base-content/50">{index}</span>
        <span className="h-px w-10 bg-gradient-to-r from-primary to-secondary" aria-hidden />
        {label}
      </p>
      <h2 className="font-display text-4xl leading-[1.05] font-semibold tracking-tight text-balance md:text-6xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 max-w-2xl text-lg text-base-content/70 text-pretty">{description}</p>
      ) : null}
    </Reveal>
  );
}

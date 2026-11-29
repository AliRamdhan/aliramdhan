import { LuArrowUpRight, LuMail, LuMapPin } from "react-icons/lu";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Reveal } from "@/components/ui/Reveal";
import { profile, socials } from "@/data/portfolio";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden px-5 py-24 md:px-8 md:py-36">
      <div
        aria-hidden
        className="absolute bottom-0 left-1/2 -z-10 h-[28rem] w-[60rem] max-w-[150vw] -translate-x-1/2 translate-y-1/3 rounded-full bg-gradient-to-r from-primary/25 via-secondary/20 to-accent/20 blur-[110px]"
      />
      <div className="mx-auto max-w-4xl text-center">
        <Reveal>
          <p className="mb-5 font-mono text-xs tracking-[0.25em] text-secondary uppercase">
            <span className="text-base-content/50">06</span> — Contact
          </p>
          <h2 className="font-display text-5xl leading-[1.02] font-bold tracking-tight text-balance md:text-7xl">
            Have an idea? <br className="hidden sm:block" />
            <span className="text-gradient">Let&apos;s build it.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-base-content/70 text-pretty">
            I&apos;m open to full-time roles, freelance projects and interesting collaborations. My inbox is always
            open — I usually reply within a day.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a href={`mailto:${profile.email}`} className="btn btn-primary btn-lg rounded-full px-8 shadow-lg shadow-primary/30">
            <LuMail className="size-5" aria-hidden /> {profile.email}
          </a>
          <CopyEmail email={profile.email} />
        </Reveal>

        <Reveal delay={0.2} className="mt-12 flex flex-wrap items-center justify-center gap-3">
          {socials
            .filter((s) => s.href.startsWith("http"))
            .map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="glass-panel group inline-flex items-center gap-3 rounded-full px-5 py-3 text-sm transition-colors hover:border-primary/50"
              >
                <Icon className="size-4" aria-hidden />
                {label}
                <LuArrowUpRight
                  className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </a>
            ))}
          <span className="inline-flex items-center gap-2 px-3 text-sm text-base-content/60">
            <LuMapPin className="size-4" aria-hidden /> {profile.location}
          </span>
        </Reveal>
      </div>
    </section>
  );
}

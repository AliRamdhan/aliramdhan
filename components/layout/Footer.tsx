import { LuArrowUp } from "react-icons/lu";
import { navLinks, profile, socials } from "@/data/portfolio";
import { LocalClock } from "./LocalClock";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-base-content/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-12 md:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-sm">
            <p className="font-display text-2xl font-semibold">
              {profile.shortName}
              <span className="text-gradient">.dev</span>
            </p>
            <p className="mt-2 text-sm text-base-content/60">
              {profile.role} based in {profile.location}. Designed &amp; built with Next.js, Three.js and Motion.
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-base-content/70">
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`} className="link link-hover">
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col-reverse items-start justify-between gap-6 border-t border-base-content/10 pt-6 text-sm text-base-content/60 md:flex-row md:items-center">
          <p>
            © {year} {profile.name}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <LocalClock timeZone={profile.timezone} label={profile.timezoneLabel} />
            <div className="flex items-center gap-1">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  className="btn btn-ghost btn-circle btn-sm"
                >
                  <Icon className="size-4" aria-hidden />
                </a>
              ))}
            </div>
            <a href="#top" className="btn btn-outline btn-sm rounded-full">
              Back to top <LuArrowUp className="size-4" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

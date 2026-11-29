"use client";

import { motion, type Variants } from "motion/react";
import { LuArrowDown, LuArrowUpRight, LuDownload } from "react-icons/lu";
import { HeroCanvas } from "@/components/three/HeroCanvas";
import { profile, socials } from "@/data/portfolio";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

const [firstName, ...rest] = profile.name.split(" ");
const lastName = rest.join(" ");

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-dvh items-end overflow-hidden md:items-center">
      <div
        aria-hidden
        className="bg-grid absolute inset-0 -z-20 opacity-50 [mask-image:radial-gradient(ellipse_70%_60%_at_60%_45%,black,transparent)]"
      />
      <div className="absolute inset-0 -z-10">
        <HeroCanvas />
      </div>
      {/* Keeps text readable where it overlaps the sphere on small screens. */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-base-100 via-base-100/70 to-transparent md:hidden"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto w-full max-w-6xl px-5 pt-28 pb-24 md:px-8 md:pb-28"
      >
        <div className="max-w-2xl">
          <motion.div variants={item} className="mb-6 flex flex-wrap items-center gap-3">
            {profile.available ? (
              <span className="glass-panel inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium">
                <span className="inline-grid *:[grid-area:1/1]">
                  <span className="status status-success animate-ping" />
                  <span className="status status-success" />
                </span>
                Available for work
              </span>
            ) : null}
            <span className="font-mono text-xs tracking-widest text-base-content/60 uppercase">
              {profile.focus.join(" · ")}
            </span>
          </motion.div>

          <motion.p variants={item} className="mb-3 font-mono text-sm text-secondary">
            Hi, I&apos;m a {profile.role.toLowerCase()} —
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display text-6xl leading-[0.95] font-bold tracking-tight sm:text-7xl lg:text-8xl"
          >
            {firstName}
            {lastName ? (
              <>
                <br />
                <span className="text-gradient">{lastName}</span>
              </>
            ) : null}
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-xl text-xl font-medium text-balance md:text-2xl">
            {profile.headline}
          </motion.p>
          <motion.p variants={item} className="mt-4 max-w-lg text-base text-base-content/70 text-pretty">
            {profile.intro}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn btn-primary rounded-full px-6 shadow-lg shadow-primary/30">
              View my work <LuArrowUpRight className="size-4" aria-hidden />
            </a>
            <a href="#contact" className="btn btn-ghost glass-panel rounded-full px-6">
              Get in touch
            </a>
            {profile.resumeUrl ? (
              <a href={profile.resumeUrl} className="btn btn-link text-base-content/80" download>
                <LuDownload className="size-4" aria-hidden /> Résumé
              </a>
            ) : null}
          </motion.div>

          <motion.ul variants={item} className="mt-8 flex items-center gap-2" aria-label="Social links">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  className="btn btn-ghost btn-circle btn-sm text-base-content/70 hover:text-primary"
                >
                  <Icon className="size-4" aria-hidden />
                </a>
              </li>
            ))}
          </motion.ul>
        </div>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-base-content/50 uppercase md:flex"
      >
        Scroll
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}>
          <LuArrowDown className="size-4" aria-hidden />
        </motion.span>
      </motion.a>
    </section>
  );
}

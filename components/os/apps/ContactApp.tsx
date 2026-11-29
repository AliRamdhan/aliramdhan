"use client";

import { useState } from "react";
import { LuArrowUpRight, LuSend } from "react-icons/lu";
import { LocalClock } from "@/components/layout/LocalClock";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { profile, socials } from "@/data/portfolio";

export function ContactApp() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function send(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Hello from ${name || "your portfolio"}`);
    const body = encodeURIComponent(message);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <div className="space-y-7 p-5 md:p-7">
      <div>
        <h2 className="font-display text-3xl leading-tight font-bold tracking-tight">
          Have an idea? <span className="text-gradient">Let&apos;s build it.</span>
        </h2>
        <p className="mt-2 text-sm text-base-content/65">
          Open to full-time roles, freelance and collaborations. It&apos;s{" "}
          <LocalClock timeZone={profile.timezone} label={profile.timezoneLabel} /> in Jakarta right now.
        </p>
      </div>

      <form onSubmit={send} className="space-y-3 rounded-box border border-base-content/10 bg-base-200/50 p-4 font-mono text-sm">
        <label className="flex items-center gap-2">
          <span className="text-secondary">$ name</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="your name"
            className="input input-sm input-ghost flex-1 font-mono"
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-secondary">$ message</span>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            rows={4}
            placeholder="Tell me about your project…"
            className="textarea textarea-ghost w-full font-mono"
          />
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <button type="submit" className="btn btn-primary btn-sm rounded-full">
            <LuSend className="size-4" aria-hidden /> Send via email
          </button>
          <CopyEmail email={profile.email} />
        </div>
      </form>

      <ul className="divide-y divide-base-content/10 rounded-box border border-base-content/10">
        {socials.map(({ label, handle, href, icon: Icon }) => (
          <li key={label}>
            <a
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="group flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-base-content/5"
            >
              <Icon className="size-4 text-base-content/60" aria-hidden />
              <span className="w-20 text-sm font-medium">{label}</span>
              <span className="flex-1 truncate font-mono text-xs text-base-content/60">{handle}</span>
              <LuArrowUpRight
                className="size-4 text-base-content/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                aria-hidden
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

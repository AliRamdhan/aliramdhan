"use client";

import { useEffect, useState } from "react";

/** Live clock in a fixed time zone. Renders a placeholder until mounted to avoid hydration mismatch. */
export function LocalClock({ timeZone, label }: { timeZone: string; label: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return (
    <span className="font-mono tabular-nums">
      {time ?? "--:--:--"} {label}
    </span>
  );
}

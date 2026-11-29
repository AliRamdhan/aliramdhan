"use client";

import { MotionConfig } from "motion/react";

/** Global client providers. Motion respects the OS "reduce motion" setting. */
export function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

"use client";

import { MotionConfig } from "motion/react";

/**
 * reducedMotion="user": when the OS asks for reduced motion, Motion skips
 * transform animations (movement, scale) and keeps opacity, so every
 * transition becomes a gentle cross-fade instead of disappearing.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

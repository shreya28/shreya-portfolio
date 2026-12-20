"use client";

import { MotionConfig } from "framer-motion";

export function PastelProviders({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

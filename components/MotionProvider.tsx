"use client";

import { LazyMotion, domAnimation } from "framer-motion";

/**
 * Loads only the DOM animation feature set of framer-motion (not the full
 * library), so the initial JS bundle stays small. Use the `m` component
 * (not `motion`) inside this provider.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <LazyMotion features={domAnimation}>{children}</LazyMotion>;
}

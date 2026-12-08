"use client";

import { motion, useReducedMotion } from "motion/react";
import { ReactNode } from "react";

export type RevealVariant = "up" | "down" | "left" | "right" | "scale" | "fade";

interface MotionRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  variant?: RevealVariant;
  immediate?: boolean;
  className?: string;
}

const INITIAL_OFFSETS: Record<RevealVariant, { x?: number; y?: number; scale?: number }> = {
  up: { y: 22 },
  down: { y: -22 },
  left: { x: 24 },
  right: { x: -24 },
  scale: { scale: 0.96, y: 12 },
  fade: {},
};

export function MotionReveal({
  children,
  delay = 0,
  duration = 0.62,
  variant = "up",
  immediate = false,
  className = "",
}: MotionRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const initial = { opacity: 0, ...INITIAL_OFFSETS[variant] };
  const target = { opacity: 1, x: 0, y: 0, scale: 1 };
  const transition = {
    duration,
    delay,
    ease: [0.16, 1, 0.3, 1] as const,
  };

  if (immediate) {
    return (
      <motion.div
        initial={initial}
        animate={target}
        transition={transition}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initial}
      whileInView={target}
      viewport={{ once: true, amount: "some" }}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}

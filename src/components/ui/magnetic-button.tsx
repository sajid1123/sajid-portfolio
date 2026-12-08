
"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";

import type {
  MouseEvent,
  ReactNode,
} from "react";

import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary";
  className?: string;
}

export default function MagneticButton({
  children,
  href,
  variant = "primary",
  className,
}: MagneticButtonProps) {
  const reduceMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, {
    stiffness: 180,
    damping: 18,
  });

  const springY = useSpring(y, {
    stiffness: 180,
    damping: 18,
  });

  function handleMouseMove(
    event: MouseEvent<HTMLAnchorElement>
  ) {
    if (reduceMotion) return;

    const rect =
      event.currentTarget.getBoundingClientRect();

    const offsetX =
      event.clientX - rect.left - rect.width / 2;

    const offsetY =
      event.clientY - rect.top - rect.height / 2;

    x.set(offsetX * 0.16);
    y.set(offsetY * 0.16);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onBlur={handleMouseLeave}
      style={{
        x: reduceMotion ? 0 : springX,
        y: reduceMotion ? 0 : springY,
      }}
      whileTap={
        reduceMotion ? undefined : { scale: 0.96 }
      }
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-colors",

        variant === "primary"
          ? "bg-violet-700 text-white shadow-lg shadow-violet-600/20 hover:bg-violet-600"
          : "border border-border bg-surface/50 text-foreground hover:border-primary",

        className
      )}
    >
      {children}
    </motion.a>
  );
}

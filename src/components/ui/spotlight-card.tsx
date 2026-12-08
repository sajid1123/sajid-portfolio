
"use client";

import {
  useRef,
  type MouseEvent,
  type ReactNode,
} from "react";

import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

export default function SpotlightCard({
  children,
  className,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  function handleMouseMove(
    event: MouseEvent<HTMLDivElement>
  ) {
    if (!cardRef.current || reduceMotion) return;

    const rect =
      cardRef.current.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    cardRef.current.style.setProperty(
      "--mouse-x",
      `${x}px`
    );

    cardRef.current.style.setProperty(
      "--mouse-y",
      `${y}px`
    );
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={cn(
        "group animated-border relative rounded-3xl",
        className
      )}
    >
      <div className="relative h-full overflow-hidden rounded-3xl border border-border bg-surface p-7 transition-colors group-hover:border-primary/30">

        {!reduceMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(350px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), var(--spotlight), transparent 80%)",
            }}
          />
        )}

        <div className="relative z-10">
          {children}
        </div>

      </div>
    </div>
  );
}

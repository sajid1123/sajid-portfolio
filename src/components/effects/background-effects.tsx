
"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

export default function BackgroundEffects() {
  const spotlightRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    const pointerQuery = window.matchMedia(
      "(pointer: fine)"
    );

    if (!pointerQuery.matches) return;

    function handlePointerMove(event: PointerEvent) {
      if (
        !spotlightRef.current ||
        event.pointerType !== "mouse"
      ) {
        return;
      }

      spotlightRef.current.style.setProperty(
        "--cursor-x",
        `${event.clientX}px`
      );

      spotlightRef.current.style.setProperty(
        "--cursor-y",
        `${event.clientY}px`
      );
    }

    window.addEventListener(
      "pointermove",
      handlePointerMove,
      { passive: true }
    );

    return () => {
      window.removeEventListener(
        "pointermove",
        handlePointerMove
      );
    };
  }, [reduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Futuristic grid */}
      <div className="background-grid absolute inset-0" />

      {/* Purple ambient lighting */}
      <div className="absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-violet-600/15 blur-[140px]" />

      {/* Cyan ambient lighting */}
      <div className="absolute -right-40 top-1/3 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[140px]" />

      {/* Bottom purple glow */}
      <div className="absolute bottom-0 left-1/3 h-[300px] w-[300px] rounded-full bg-purple-600/10 blur-[120px]" />

      {/* Mouse-following spotlight */}
      {!reduceMotion && (
        <div
          ref={spotlightRef}
          className="absolute inset-0 hidden [@media(pointer:fine)]:block"
          style={{
            background:
              "radial-gradient(550px circle at var(--cursor-x, 50%) var(--cursor-y, 50%), var(--spotlight), transparent 75%)",
          }}
        />
      )}
    </div>
  );
}

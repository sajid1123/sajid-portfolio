
"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
} from "motion/react";

interface AnimatedLogoProps {
  size?: number;
}

export default function AnimatedLogo({
  size = 110,
}: AnimatedLogoProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className="relative flex items-center justify-center"
      style={{
        width: size + 70,
        height: size + 70,
      }}
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute inset-5 rounded-full bg-violet-600/25 blur-[45px]"
      />

      {/* Outer rotating ring */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 rounded-full border border-violet-500/25 border-t-violet-400"
        animate={
          reducedMotion
            ? undefined
            : { rotate: 360 }
        }
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Inner rotating ring */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-3 rounded-full border border-cyan-400/20 border-b-cyan-400"
        animate={
          reducedMotion
            ? undefined
            : { rotate: -360 }
        }
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Personal logo */}
      <motion.div
        initial={
          reducedMotion
            ? false
            : {
                opacity: 0,
                scale: 0.65,
                filter: "blur(12px)",
              }
        }
        animate={{
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
        }}
        transition={{
          duration: reducedMotion ? 0 : 1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-10"
      >
        <Image
          src="/branding/logo.svg"
          alt="Mohamed Sajid geometric logo"
          width={size}
          height={size}
          loading="eager"
        />
      </motion.div>
    </div>
  );
}

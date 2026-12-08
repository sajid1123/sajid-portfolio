
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";

import AnimatedLogo from "@/components/branding/animated-logo";

gsap.registerPlugin(useGSAP);

const SESSION_KEY = "sajid-intro-seen-v1";

export default function CinematicIntro() {
  const [visible, setVisible] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);

  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, "true");
    } catch {
      // Continue if browser storage is unavailable.
    }

    setVisible(false);
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    let alreadySeen = false;

    try {
      alreadySeen =
        sessionStorage.getItem(SESSION_KEY) === "true";
    } catch {
      // Storage may be disabled.
    }

    if (alreadySeen) return;

    const frame = requestAnimationFrame(() => {
      setVisible(true);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!visible) return;

    const previousOverflow =
      document.body.style.overflow;

    const previousFocus =
      document.activeElement as HTMLElement | null;

    document.body.style.overflow = "hidden";

    skipRef.current?.focus({
      preventScroll: true,
    });

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        finishIntro();
      }

      if (event.key === "Tab") {
        event.preventDefault();
        skipRef.current?.focus();
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function handleMotionChange(
      event: MediaQueryListEvent
    ) {
      if (event.matches) finishIntro();
    }

    motionPreference.addEventListener(
      "change",
      handleMotionChange
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

      motionPreference.removeEventListener(
        "change",
        handleMotionChange
      );

      if (
        previousFocus &&
        previousFocus !== document.body
      ) {
        previousFocus.focus({
          preventScroll: true,
        });
      } else {
        document
          .getElementById("main-content")
          ?.focus({ preventScroll: true });
      }
    };
  }, [visible, finishIntro]);

  useGSAP(
    () => {
      if (!visible || !containerRef.current) {
        return;
      }

      const timeline = gsap.timeline({
        onComplete: finishIntro,
      });

      timeline
        .fromTo(
          ".intro-logo",
          {
            opacity: 0,
            scale: 0.85,
          },
          {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
          },
          0.1
        )
        .fromTo(
          ".intro-brand",
          {
            opacity: 0,
            y: 25,
            letterSpacing: "0.8em",
          },
          {
            opacity: 1,
            y: 0,
            letterSpacing: "0.35em",
            duration: 0.8,
            ease: "power3.out",
          },
          0.6
        )
        .fromTo(
          ".intro-tagline",
          {
            opacity: 0,
            y: 15,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
          },
          1.0
        )
        .fromTo(
          ".intro-progress",
          {
            scaleX: 0,
          },
          {
            scaleX: 1,
            duration: 2.5,
            ease: "power1.inOut",
          },
          0.2
        )
        .to(
          containerRef.current,
          {
            opacity: 0,
            duration: 0.6,
            ease: "power2.inOut",
          },
          2.7
        );
    },
    {
      scope: containerRef,
      dependencies: [visible, finishIntro],
      revertOnUpdate: true,
    }
  );

  if (!visible) return null;

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio introduction"
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-[#08090D] px-6 text-white"
    >
      {/* Cinematic background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.16),transparent_65%)]"
      />

      <div
        aria-hidden="true"
        className="cinematic-grid absolute inset-0"
      />

      {/* Skip introduction */}
      <button
        ref={skipRef}
        type="button"
        onClick={finishIntro}
        className="absolute right-5 top-5 z-20 flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs text-zinc-300 transition-colors hover:border-violet-400 hover:text-white sm:right-8 sm:top-8"
      >
        Skip Intro
        <ArrowRight size={14} />
      </button>

      {/* Animated brand */}
      <div className="relative z-10 flex flex-col items-center text-center">

        <div className="intro-logo opacity-0">
          <AnimatedLogo size={110} />
        </div>

        <h2 className="intro-brand mt-8 font-heading text-4xl font-bold opacity-0 sm:text-6xl">
          SAJID.
        </h2>

        <p className="intro-tagline mt-5 text-xs tracking-[0.15em] text-zinc-400 opacity-0 sm:text-sm">
          WHERE TECHNOLOGY MEETS CREATIVITY.
        </p>

        <div className="mt-12 h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
          <div className="intro-progress h-full origin-left scale-x-0 bg-linear-to-r from-violet-500 to-cyan-400" />
        </div>

      </div>

      <p className="absolute bottom-8 font-mono text-[10px] tracking-[0.25em] text-zinc-500">
        INITIALIZING DIGITAL EXPERIENCE
      </p>
    </div>
  );
}

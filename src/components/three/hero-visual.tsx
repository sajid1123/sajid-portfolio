
"use client";

import dynamic from "next/dynamic";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import { useReducedMotion } from "motion/react";

import {
  Activity,
  Cpu,
  Layers,
} from "lucide-react";

import SceneFallback from "./scene-fallback";

const HeroScene = dynamic(
  () => import("./hero-scene"),
  {
    ssr: false,
    loading: () => <SceneFallback />,
  }
);

export default function HeroVisual() {
  const reducedMotion = useReducedMotion();

  const containerRef = useRef<HTMLDivElement>(null);

  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = containerRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      {
        rootMargin: "100px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full max-w-[600px]"
    >
      <div className="relative aspect-square w-full">

        {/* Background glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[15%] rounded-full bg-violet-500/15 blur-[80px]"
        />

        {/* Decorative circular outlines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[12%] rounded-full border border-primary/10"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[6%] rounded-full border border-dashed border-primary/10"
        />

        {/* Technical label */}
        <div className="pointer-events-none absolute left-2 top-6 z-10 sm:left-5">

          <div className="flex items-center gap-2 font-mono text-[10px] tracking-wider text-primary-light">
            <Cpu size={14} />
            SYS.CORE / 01
          </div>

          <p className="mt-2 font-mono text-[9px] tracking-widest text-muted">
            DIGITAL EXPERIENCE
          </p>

        </div>

        {/* Visual status */}
        <div className="pointer-events-none absolute right-2 top-6 z-10 flex items-center gap-2 font-mono text-[10px] text-accent sm:right-5">

          <span className="h-2 w-2 rounded-full bg-accent" />

          VISUAL CORE

        </div>

        {/* Interactive 3D scene */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
        >
          {reducedMotion || !inView ? (
            <SceneFallback />
          ) : (
            <HeroScene />
          )}
        </div>

        {/* Bottom-left label */}
        <div className="glass-panel pointer-events-none absolute bottom-12 left-0 z-10 flex items-center gap-3 rounded-2xl px-3 py-3 sm:px-4">

          <div className="rounded-xl bg-primary/10 p-2 text-primary-light">
            <Layers size={18} />
          </div>

          <div>
            <p className="text-[10px] text-muted">
              BUILT WITH
            </p>

            <p className="text-xs font-semibold">
              Creativity
            </p>
          </div>

        </div>

        {/* Bottom-right label */}
        <div className="glass-panel pointer-events-none absolute bottom-20 right-0 z-10 hidden items-center gap-3 rounded-2xl px-4 py-3 sm:flex">

          <div className="rounded-xl bg-accent/10 p-2 text-accent">
            <Activity size={18} />
          </div>

          <div>
            <p className="text-[10px] text-muted">
              POWERED BY
            </p>

            <p className="text-xs font-semibold">
              Technology
            </p>
          </div>

        </div>

      </div>

      <div className="text-center">
        <p className="font-mono text-[10px] tracking-[0.25em] text-primary-light">
          THE DIGITAL CORE
        </p>

        <p className="mt-2 text-xs text-muted">
          Technology meets imagination.
        </p>
      </div>

    </div>
  );
}

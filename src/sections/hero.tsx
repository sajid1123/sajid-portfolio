
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  MapPin,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import { personal } from "@/data/personal";

import Reveal from "@/components/ui/reveal";
import MagneticButton from "@/components/ui/magnetic-button";
import HeroVisual from "@/components/three/hero-visual";

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-6 pb-12 pt-36 sm:px-10 lg:px-12 lg:pt-32"
    >

      {/* Main two-column hero */}
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-8">

        {/* Left column */}
        <div className="relative z-10 text-center lg:text-left">

          {/* Personal experience label */}
          <Reveal>
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-primary/25 bg-primary/10 px-4 py-2.5">

              <span className="hero-status-dot" />

              <span className="font-mono text-[9px] tracking-[0.14em] text-primary-light sm:text-[10px]">
                PERSONAL DIGITAL EXPERIENCE
              </span>

            </div>
          </Reveal>

          {/* Main name */}
          <Reveal delay={0.1}>
            <h1
              id="hero-heading"
              className="font-heading font-bold"
            >
              <span className="mb-3 block text-2xl font-medium tracking-tight text-foreground sm:text-4xl">
                Hi, I&apos;m
              </span>

              <span className="hero-name gradient-text block">
                Mohamed
              </span>

              <span className="hero-name gradient-text block">
                Sajid.
              </span>
            </h1>
          </Reveal>

          {/* Personal tagline */}
          <Reveal delay={0.2}>
            <h2 className="mt-7 max-w-xl text-xl font-medium leading-snug sm:text-2xl lg:text-[28px]">
              {personal.tagline}
            </h2>
          </Reveal>

          {/* Professional title */}
          <Reveal delay={0.3}>
            <p className="mt-4 text-xs leading-relaxed text-primary-light sm:text-sm">
              {personal.title}
            </p>
          </Reveal>

          {/* Biography */}
          <Reveal delay={0.4}>
            <p className="mx-auto mt-6 max-w-lg text-sm leading-[1.9] text-muted sm:text-base lg:mx-0">
              {personal.bio}
            </p>
          </Reveal>

          {/* Main actions */}
          <Reveal delay={0.5}>
            <div className="mt-9 flex flex-wrap justify-center gap-4 lg:justify-start">

              <MagneticButton href="#explore">
                Explore My World
                <ArrowUpRight size={17} />
              </MagneticButton>

              <MagneticButton
                href={`mailto:${personal.email}`}
                variant="secondary"
              >
                <Mail size={17} />
                Get in Touch
              </MagneticButton>

            </div>
          </Reveal>

          {/* Social media and location */}
          <Reveal delay={0.6}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">

              <a
                href={personal.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface/50 text-muted transition-colors hover:border-primary hover:text-primary-light"
              >
                <FaGithub size={19} />
              </a>

              <a
                href={personal.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface/50 text-muted transition-colors hover:border-primary hover:text-primary-light"
              >
                <FaLinkedin size={19} />
              </a>

              <a
                href={`mailto:${personal.email}`}
                aria-label="Send email"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface/50 text-muted transition-colors hover:border-primary hover:text-primary-light"
              >
                <Mail size={19} />
              </a>

              <span className="hidden h-7 w-px bg-border sm:block" />

              <div className="flex items-center gap-2 text-xs text-muted">
                <MapPin
                  size={15}
                  className="text-primary-light"
                />
                Sri Lanka
              </div>

            </div>
          </Reveal>

        </div>

        {/* Right column — interactive 3D */}
        <Reveal
          direction="left"
          delay={0.25}
          className="min-w-0"
        >
          <HeroVisual />
        </Reveal>

      </div>

      {/* Bottom cinematic separator */}
      <Reveal delay={0.7}>
        <div className="mt-12 lg:mt-16">

          <div className="cinematic-line opacity-30" />

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">

            <div className="font-mono text-[10px] tracking-[0.18em] text-muted">
              01 / THE INTRODUCTION
            </div>

            <a
              href="#explore"
              className="group flex items-center gap-3 font-mono text-[10px] tracking-[0.15em] text-muted transition-colors hover:text-primary-light"
            >
              SCROLL TO EXPLORE

              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border transition-colors group-hover:border-primary">
                <ArrowDown size={15} />
              </span>
            </a>

          </div>

        </div>
      </Reveal>

    </section>
  );
}

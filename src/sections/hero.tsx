
import {
  ArrowUpRight,
  ArrowDown,
  Mail,
  Sparkles,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import { personal } from "@/data/personal";

import Reveal from "@/components/ui/reveal";
import MagneticButton from "@/components/ui/magnetic-button";

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 pb-20 pt-36 text-center"
    >
      {/* Introduction badge */}
      <Reveal>
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-[10px] font-medium tracking-[0.2em] text-primary-light sm:text-xs">
          <Sparkles size={14} />
          PERSONAL DIGITAL EXPERIENCE
        </div>
      </Reveal>

      {/* Main heading */}
      <Reveal delay={0.1}>
        <h1
          id="hero-heading"
          className="font-heading text-5xl font-bold leading-[1.12] tracking-tight sm:text-7xl lg:text-[100px]"
        >
          Hi, I&apos;m

          <span className="gradient-text mt-2 block">
            {personal.name}.
          </span>
        </h1>
      </Reveal>

      {/* Tagline */}
      <Reveal delay={0.2}>
        <h2 className="mt-7 text-xl font-medium sm:text-3xl">
          {personal.tagline}
        </h2>
      </Reveal>

      {/* Professional title */}
      <Reveal delay={0.3}>
        <p className="mt-4 text-sm text-muted sm:text-base">
          {personal.title}
        </p>
      </Reveal>

      {/* Personal introduction */}
      <Reveal delay={0.4}>
        <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {personal.bio}
        </p>
      </Reveal>

      {/* Main buttons */}
      <Reveal delay={0.5}>
        <div className="mt-10 flex flex-wrap justify-center gap-4">

          <MagneticButton href="#explore">
            Explore My World
            <ArrowUpRight size={18} />
          </MagneticButton>

          <MagneticButton
            href={`mailto:${personal.email}`}
            variant="secondary"
          >
            <Mail size={18} />
            Get in Touch
          </MagneticButton>

        </div>
      </Reveal>

      {/* Social links */}
      <Reveal delay={0.6}>
        <div className="mt-10 flex items-center justify-center gap-4">

          <a
            href={personal.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface/50 text-muted transition-colors hover:border-primary hover:text-primary-light"
          >
            <FaGithub size={20} />
          </a>

          <a
            href={personal.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface/50 text-muted transition-colors hover:border-primary hover:text-primary-light"
          >
            <FaLinkedin size={20} />
          </a>

          <a
            href={`mailto:${personal.email}`}
            aria-label="Send email"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface/50 text-muted transition-colors hover:border-primary hover:text-primary-light"
          >
            <Mail size={20} />
          </a>

        </div>
      </Reveal>

      {/* Scroll indicator */}
      <Reveal delay={0.7}>
        <a
          href="#explore"
          className="mt-14 inline-flex flex-col items-center gap-3 text-xs tracking-widest text-muted transition-colors hover:text-primary-light"
        >
          SCROLL TO EXPLORE

          <span className="animate-float flex h-9 w-9 items-center justify-center rounded-full border border-border">
            <ArrowDown size={16} />
          </span>
        </a>
      </Reveal>

    </section>
  );
}

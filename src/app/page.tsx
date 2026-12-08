
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

import {
  ArrowUpRight,
  Mail,
  Code2,
  Sparkles,
  Orbit,
} from "lucide-react";

import {
  FaGithub as Github,
  FaLinkedin as Linkedin,
} from "react-icons/fa";

import { personal } from "@/data/personal";

export default function Home() {
  const reduceMotion = useReducedMotion();

  const features = [
    {
      title: "Selected Work",
      description: "Explore my creative projects.",
      icon: Code2,
    },
    {
      title: "Tech Universe",
      description: "Discover my technical skills.",
      icon: Orbit,
    },
    {
      title: "Sajid AI",
      description: "Meet my digital assistant.",
      icon: Sparkles,
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden">

      {/* Background lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-purple-600/20 blur-[140px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-cyan-500/10 blur-[140px]"
      />

      {/* Navigation */}
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">

        <Link
  href="/"
  className="flex items-center gap-2"
  aria-label="Sajid portfolio home"
>
  <Image
    src="/branding/logo.svg"
    alt=""
    width={42}
    height={42}
  />

  <span className="font-heading text-xl font-bold tracking-widest">
    SAJID
  </span>
</Link>

      </header>

      {/* Hero Section */}
      <section className="relative z-10 mx-auto flex min-h-[65vh] max-w-6xl flex-col items-center justify-center px-6 py-20 text-center">

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs tracking-widest text-primary-light"
        >
          <Sparkles size={14} />
          PERSONAL DIGITAL EXPERIENCE
        </motion.div>

        <motion.h1
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            delay: reduceMotion ? 0 : 0.2,
          }}
          className="text-5xl font-bold leading-tight tracking-tight sm:text-7xl lg:text-8xl"
        >
          Hi, I&apos;m
          <br />

          <span className="gradient-text">
            {personal.name}.
          </span>
        </motion.h1>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
            delay: reduceMotion ? 0 : 0.4,
          }}
        >
          <h2 className="mt-6 text-xl font-medium text-white/90 sm:text-3xl">
            {personal.tagline}
          </h2>

          <p className="mt-4 text-sm text-muted sm:text-base">
            {personal.title}
          </p>

          <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-muted">
            {personal.bio}
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
            delay: reduceMotion ? 0 : 0.6,
          }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <a
            href="#explore"
            className="inline-flex items-center gap-2 rounded-full bg-violet-700 px-7 py-3 font-medium text-white transition-colors hover:bg-violet-600"
          >
            Explore My World
            <ArrowUpRight size={18} />
          </a>

          <a
            href={`mailto:${personal.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3 font-medium transition-colors hover:border-primary"
          >
            <Mail size={18} />
            Get in Touch
          </a>
        </motion.div>

        {/* Social Links */}
        <div className="mt-10 flex items-center gap-6 text-muted">

          <a
            href={personal.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="transition-colors hover:text-primary-light"
          >
            <Github size={22} />
          </a>

          <a
            href={personal.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="transition-colors hover:text-primary-light"
          >
            <Linkedin size={22} />
          </a>

          <a
            href={`mailto:${personal.email}`}
            aria-label="Email"
            className="transition-colors hover:text-primary-light"
          >
            <Mail size={22} />
          </a>

        </div>

      </section>

      {/* Feature Preview Cards */}
      <section
        id="explore"
        className="relative z-10 mx-auto max-w-6xl px-6 pb-20"
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              initial={
                reduceMotion ? false : { opacity: 0, y: 20 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : index * 0.15,
              }}
              className="glass-panel rounded-2xl p-7 transition-colors hover:border-primary/50"
            >
              <feature.icon
                size={30}
                className="mb-5 text-primary-light"
              />

              <h3 className="text-xl font-semibold">
                {feature.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-muted">
                {feature.description}
              </p>

              <span className="mt-5 inline-block text-xs tracking-widest text-primary-light">
                COMING SOON
              </span>
            </motion.article>
          ))}

        </div>
      </section>

     {/* Footer */}
<footer className="relative z-10 border-t border-white/5 px-6 py-6 text-center text-sm text-muted">
  © 2026 Mohamed Sajid
  <br />
  Where Technology Meets Creativity.
</footer>

    </main>
  );
}

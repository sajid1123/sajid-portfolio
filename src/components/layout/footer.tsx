
import Image from "next/image";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import {
  Mail,
  ArrowUpRight,
} from "lucide-react";

import { personal } from "@/data/personal";
import Reveal from "@/components/ui/reveal";
import MagneticButton from "@/components/ui/magnetic-button";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative border-t border-border"
    >
      <div className="mx-auto max-w-6xl px-6 py-20">

        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">

            <div>
              <p className="mb-4 text-xs tracking-[0.2em] text-primary-light">
                LET&apos;S CONNECT
              </p>

              <h2 className="font-heading text-4xl font-bold sm:text-5xl">
                Let&apos;s create
                <span className="gradient-text block">
                  something meaningful.
                </span>
              </h2>

              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
                Interested in collaborating,
                discussing ideas or connecting?
                Feel free to reach out.
              </p>
            </div>

            <MagneticButton
              href={`mailto:${personal.email}`}
            >
              Get in Touch
              <ArrowUpRight size={18} />
            </MagneticButton>

          </div>
        </Reveal>

        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-border pt-8 md:flex-row">

          <div className="flex items-center gap-2">
            <Image
              src="/branding/logo.svg"
              alt=""
              width={32}
              height={32}
            />

            <span className="font-heading font-bold tracking-widest">
              SAJID.
            </span>
          </div>

          <p className="text-center text-xs text-muted">
            © 2026 Mohamed Sajid.
            <br />
            Where Technology Meets Creativity.
          </p>

          <div className="flex items-center gap-5">

            <a
              href={personal.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-muted transition-colors hover:text-primary-light"
            >
              <FaGithub size={20} />
            </a>

            <a
              href={personal.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-muted transition-colors hover:text-primary-light"
            >
              <FaLinkedin size={20} />
            </a>

            <a
              href={`mailto:${personal.email}`}
              aria-label="Send email"
              className="text-muted transition-colors hover:text-primary-light"
            >
              <Mail size={20} />
            </a>

          </div>

        </div>

      </div>
    </footer>
  );
}


"use client";

import Image from "next/image";
import Link from "next/link";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import ThemeToggle from "@/components/ui/theme-toggle";
import { personal } from "@/data/personal";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Explore", href: "#explore" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuButtonRef =
    useRef<HTMLButtonElement>(null);

  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [menuOpen]);

  return (
    <motion.header
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: -20 }
      }
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.6,
      }}
      className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6"
    >
      <div className="relative mx-auto max-w-6xl">

        <nav
          aria-label="Main navigation"
          className="glass-panel flex items-center justify-between rounded-full px-4 py-2.5 shadow-xl shadow-black/5 sm:px-6"
        >
          {/* Brand logo */}
          <Link
            href="/"
            aria-label="Sajid portfolio home"
            className="flex shrink-0 items-center gap-2"
          >
            <Image
              src="/branding/logo.svg"
              alt=""
              width={38}
              height={38}
            />

            <span className="font-heading text-lg font-bold tracking-widest">
              SAJID.
            </span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
              >
                {link.label}

                <span className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-primary transition-all duration-300 group-hover:w-full group-focus-visible:w-full" />
              </a>
            ))}
          </div>

          {/* Right-side actions */}
          <div className="flex items-center gap-2">

            <ThemeToggle />

            <a
              href={`mailto:${personal.email}`}
              className="hidden items-center gap-2 rounded-full bg-violet-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-600 sm:inline-flex"
            >
              Let&apos;s Talk
              <ArrowUpRight size={15} />
            </a>

            {/* Mobile menu button */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={
                menuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface md:hidden"
            >
              {menuOpen ? (
                <X size={20} />
              ) : (
                <Menu size={20} />
              )}
            </button>

          </div>
        </nav>

        {/* Mobile navigation */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: -10 }
              }
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: reduceMotion ? 0 : -10,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.2,
              }}
              className="glass-panel absolute left-0 right-0 top-full mt-3 flex flex-col gap-2 rounded-3xl p-5 shadow-xl md:hidden"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    setMenuOpen(false);
                    menuButtonRef.current?.focus();
                  }}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-primary/10 hover:text-primary-light"
                >
                  {link.label}
                </a>
              ))}

              <a
                href={`mailto:${personal.email}`}
                onClick={() => setMenuOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-violet-700 px-5 py-3 text-sm font-semibold text-white"
              >
                Let&apos;s Talk
                <ArrowUpRight size={16} />
              </a>
            </motion.nav>
          )}
        </AnimatePresence>

      </div>
    </motion.header>
  );
}

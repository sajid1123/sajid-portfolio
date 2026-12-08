
"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { motion, useReducedMotion } from "motion/react";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const reduceMotion = useReducedMotion();

  function toggleTheme() {
    setTheme(
      resolvedTheme === "dark" ? "light" : "dark"
    );
  }

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      whileHover={
        reduceMotion ? undefined : { scale: 1.08 }
      }
      whileTap={
        reduceMotion ? undefined : { scale: 0.92 }
      }
      aria-label="Toggle color theme"
      title="Toggle color theme"
      className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:border-primary hover:text-primary-light"
    >
      <Sun
        size={18}
        aria-hidden="true"
        className="hidden dark:block"
      />

      <Moon
        size={18}
        aria-hidden="true"
        className="block dark:hidden"
      />
    </motion.button>
  );
}

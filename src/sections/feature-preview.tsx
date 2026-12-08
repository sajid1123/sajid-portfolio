
import {
  Code2,
  Orbit,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

import SpotlightCard from "@/components/ui/spotlight-card";
import Reveal from "@/components/ui/reveal";

const features = [
  {
    number: "01",
    title: "Selected Work",
    description:
      "Discover my projects, creative solutions and real-world digital experiences.",
    icon: Code2,
  },
  {
    number: "02",
    title: "Tech Universe",
    description:
      "Explore the technologies, tools and technical skills behind my work.",
    icon: Orbit,
  },
  {
    number: "03",
    title: "Sajid AI",
    description:
      "Meet my intelligent digital assistant and discover more about my journey.",
    icon: Sparkles,
  },
];

export default function FeaturePreview() {
  return (
    <section
      id="explore"
      aria-labelledby="explore-heading"
      className="mx-auto max-w-6xl px-6 py-24"
    >
      <Reveal>
        <p className="mb-4 text-xs font-medium tracking-[0.25em] text-primary-light">
          01 / DISCOVER MY WORLD
        </p>

        <h2
          id="explore-heading"
          className="font-heading text-4xl font-bold tracking-tight sm:text-5xl"
        >
          More than
          <span className="gradient-text">
            {" "}just code.
          </span>
        </h2>

        <p className="mt-5 max-w-xl leading-relaxed text-muted">
          A digital space where development,
          creativity and technology come together.
        </p>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">

        {features.map((feature, index) => (
          <Reveal
            key={feature.title}
            delay={index * 0.12}
            className="h-full"
          >
            <SpotlightCard className="h-full">

              <div className="mb-10 flex items-center justify-between">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary-light">
                  <feature.icon size={26} />
                </div>

                <span className="font-mono text-xs text-muted">
                  {feature.number}
                </span>

              </div>

              <h3 className="text-2xl font-semibold">
                {feature.title}
              </h3>

              <p className="mt-3 min-h-[72px] text-sm leading-relaxed text-muted">
                {feature.description}
              </p>

              <div className="mt-8 flex items-center justify-between border-t border-border pt-5">

                <span className="text-[10px] font-medium tracking-[0.2em] text-primary-light">
                  COMING SOON
                </span>

                <ArrowUpRight
                  size={18}
                  className="text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />

              </div>

            </SpotlightCard>
          </Reveal>
        ))}

      </div>
    </section>
  );
}


import CinematicIntro from "@/components/cinematic/cinematic-intro";

import Hero from "@/sections/hero";
import FeaturePreview from "@/sections/feature-preview";

export default function Home() {
  return (
    <>
      <CinematicIntro />

      <main
        id="main-content"
        tabIndex={-1}
      >
        <Hero />

        <FeaturePreview />
      </main>
    </>
  );
}

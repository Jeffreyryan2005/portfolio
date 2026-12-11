"use client";

import { useCallback, useState } from "react";

import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { BentoGridSection } from "@/components/sections/bento-grid";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Certifications } from "@/components/sections/certifications";
import { Contact } from "@/components/sections/contact";

import { SectionDivider } from "@/components/ui/section-divider";
import { Atmosphere } from "@/components/effects/atmosphere";
import { ScrollProgress } from "@/components/effects/scroll-progress";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { SwarmBuilder } from "@/components/effects/swarm-builder";

export default function Home() {
  const [isSwarmActive, setIsSwarmActive] = useState(true);
  const [buildKey, setBuildKey] = useState(0);

  const handleSwarmComplete = useCallback(() => {
    setIsSwarmActive(false);
  }, []);

  const handleReplayBuild = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setBuildKey((prev) => prev + 1);
    setIsSwarmActive(true);
  }, []);

  return (
    <>
      <CustomCursor />
      <Atmosphere />
      <ScrollProgress />
      <SwarmBuilder key={buildKey} active={isSwarmActive} onComplete={handleSwarmComplete} />

      <Navbar onReplayBuild={handleReplayBuild} />
      <main className="relative z-10 flex flex-col w-full">
        <Hero onReplayBuild={handleReplayBuild} />
        <SectionDivider />
        <BentoGridSection />
        <SectionDivider />
        <div className="w-full bg-[#030303]/95 md:bg-[#030303]/90 md:backdrop-blur-xl border-y border-white/5">
          <Experience />
        </div>
        <SectionDivider />
        <Projects />
        <SectionDivider />
        <Skills />
        <SectionDivider />
        <div className="w-full bg-[#030303]/95 md:bg-[#030303]/90 md:backdrop-blur-xl border-y border-white/5">
          <Certifications />
        </div>
        <Contact />
      </main>
    </>
  );
}

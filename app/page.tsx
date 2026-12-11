"use client";

import { useCallback, useEffect, useState } from "react";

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
import { GuidedTour } from "@/components/effects/guided-tour";
import { ACCENT_THEMES, applyAccentTheme, type AccentTheme } from "@/lib/theme";

export default function Home() {
  const [isSwarmActive, setIsSwarmActive] = useState(true);
  const [isTourActive, setIsTourActive] = useState(false);
  const [buildKey, setBuildKey] = useState(0);
  const [selectedTheme, setSelectedTheme] = useState<AccentTheme>(ACCENT_THEMES[0]);

  useEffect(() => {
    applyAccentTheme(selectedTheme);
  }, [selectedTheme]);

  const handlePreviewTheme = useCallback((theme: AccentTheme) => {
    applyAccentTheme(theme);
  }, []);

  const handleSelectTheme = useCallback((theme: AccentTheme) => {
    setSelectedTheme(theme);
    applyAccentTheme(theme);
  }, []);

  const handleSwarmComplete = useCallback(() => {
    setIsSwarmActive(false);
    applyAccentTheme(selectedTheme);
  }, [selectedTheme]);

  const handleReplayBuild = useCallback(() => {
    setIsTourActive(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setBuildKey((prev) => prev + 1);
    setIsSwarmActive(true);
  }, []);

  const handleStartTour = useCallback(() => {
    setIsSwarmActive(false);
    applyAccentTheme(selectedTheme);
    setIsTourActive(true);
  }, [selectedTheme]);

  const handleExitTour = useCallback(() => {
    setIsTourActive(false);
  }, []);

  return (
    <>
      <CustomCursor />
      <Atmosphere />
      <ScrollProgress />
      <SwarmBuilder
        key={buildKey}
        active={isSwarmActive}
        onComplete={handleSwarmComplete}
        onPreviewTheme={handlePreviewTheme}
        finalTheme={selectedTheme}
      />
      <GuidedTour active={isTourActive} onExit={handleExitTour} />

      <Navbar
        onReplayBuild={handleReplayBuild}
        onStartTour={handleStartTour}
        isTourActive={isTourActive}
      />
      <main className="relative z-10 flex flex-col w-full">
        <Hero
          onReplayBuild={handleReplayBuild}
          onStartTour={handleStartTour}
          selectedTheme={selectedTheme}
          onSelectTheme={handleSelectTheme}
        />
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

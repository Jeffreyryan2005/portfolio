"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { Compass, Play } from "lucide-react";
import { siteConfig } from "@/lib/data";
import { ACCENT_THEMES, type AccentTheme } from "@/lib/theme";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { TypingEffect } from "@/components/ui/typing-effect";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";

interface HeroProps {
  onReplayBuild?: () => void;
  onStartTour?: () => void;
  selectedTheme?: AccentTheme;
  onSelectTheme?: (theme: AccentTheme) => void;
}

export function Hero({
  onReplayBuild,
  onStartTour,
  selectedTheme = ACCENT_THEMES[0],
  onSelectTheme,
}: HeroProps) {
  const prefersReducedMotion = useReducedMotion();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden pt-20 pb-16 sm:pt-24 sm:pb-20 bg-[#030303]"
    >
      <div className="relative z-10 w-full max-w-[85rem] px-6 mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-7 sm:gap-10 lg:gap-16">
        {/* Left Content */}
        <div className="flex-1 text-center lg:text-left flex flex-col items-center lg:items-start w-full">
          <div className="mb-4 sm:mb-6 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-[10px] font-semibold text-white/75 uppercase tracking-[0.22em]">
                Available for Work
              </span>
            </div>

            {onSelectTheme && (
              <div
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1.5"
                role="group"
                aria-label="Accent color theme"
              >
                {ACCENT_THEMES.map((theme) => {
                  const isActive = selectedTheme.id === theme.id;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => onSelectTheme(theme)}
                      title={`Switch accent to ${theme.name}`}
                      aria-label={`Switch accent color to ${theme.name}`}
                      aria-pressed={isActive}
                      className={`h-3 w-3 rounded-full transition-transform cursor-pointer ${
                        isActive
                          ? "scale-125 ring-2 ring-white/80 ring-offset-1 ring-offset-[#030303]"
                          : "opacity-65 hover:opacity-100 hover:scale-110"
                      }`}
                      style={{ backgroundColor: theme.primary }}
                    />
                  );
                })}
              </div>
            )}

            {onReplayBuild && (
              <button
                type="button"
                onClick={onReplayBuild}
                className="lg:hidden inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-white/85"
              >
                <Play
                  size={10}
                  className="fill-current"
                  style={{ color: "var(--accent-primary)" }}
                />
                <span>Replay Build</span>
              </button>
            )}

            {onStartTour && (
              <button
                type="button"
                onClick={onStartTour}
                className="lg:hidden inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-white/85"
              >
                <Compass size={11} style={{ color: "var(--accent-primary)" }} />
                <span>Tour</span>
              </button>
            )}
          </div>

          <div
            data-swarm-id="hero-headline"
            className="flex flex-col items-center lg:items-start w-fit max-w-full"
          >
            <h1 className="mb-4 sm:mb-6 text-4xl sm:text-6xl md:text-7xl font-bold tracking-tighter text-white font-[family-name:var(--font-space-grotesk)] leading-[0.95]">
              <span className="block text-white/70">Hi, I&apos;m</span>
              <span className="block text-white">Jeffrey Ryan.</span>
            </h1>

            <div className="text-lg sm:text-2xl text-white/60 mb-4 sm:mb-6 max-w-xl font-light tracking-normal leading-snug min-h-[2rem]">
              <TypingEffect words={siteConfig.heroSubtitles} />
            </div>
          </div>

          {/* Mini Tech Badges */}
          <div
            data-swarm-id="hero-badges"
            className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-5 sm:mb-7"
          >
            {["Next.js", "TypeScript", "AWS", "AI Systems"].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-[10px] font-bold tracking-widest uppercase text-white/75 bg-white/[0.04] border border-white/[0.1] rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>

          <p className="mb-6 sm:mb-9 text-sm sm:text-base text-white/55 leading-relaxed max-w-[55ch] mx-auto lg:mx-0 font-light">
            {siteConfig.resumeTagline}
          </p>

          <div
            data-swarm-id="hero-cta"
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 w-fit"
          >
            <MagneticButton
              onClick={() => scrollTo("projects")}
              className="px-7 py-3 sm:px-8 sm:py-3.5 text-sm before:hover:opacity-40"
            >
              View Projects
            </MagneticButton>

            <div className="flex gap-3">
              <MagneticButton
                href={siteConfig.github}
                aria-label="GitHub profile"
                className="px-4 py-3"
              >
                <GithubIcon size={18} className="text-white/65 hover:text-white transition-colors" />
              </MagneticButton>
              <MagneticButton
                href={siteConfig.linkedin}
                aria-label="LinkedIn profile"
                className="px-4 py-3"
              >
                <LinkedinIcon size={18} className="text-white/65 hover:text-white transition-colors" />
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Right Content: Grounded Editorial Studio Portrait */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.25, 1, 0.5, 1] }}
          className="relative flex items-center justify-center shrink-0"
        >
          <div
            data-swarm-id="hero-portrait"
            className="relative w-44 h-52 sm:w-64 sm:h-[296px] md:w-[300px] md:h-[344px] rounded-2xl overflow-hidden bg-[#16181c] border border-white/10 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.9)]"
          >
            <Image
              src="/profile-editorial.png"
              alt={siteConfig.fullName}
              fill
              priority
              sizes="(max-width: 640px) 176px, (max-width: 768px) 256px, 300px"
              className="object-cover object-top"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
              aria-hidden="true"
            />
            <div className="pointer-events-none absolute bottom-3 left-3 right-3 hidden sm:flex items-center justify-between text-[11px] font-mono text-white/70">
              <span>{siteConfig.fullName}</span>
              <span className="text-white/45">IN</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="hidden md:flex absolute bottom-7 left-1/2 -translate-x-1/2 flex-col items-center gap-2.5">
        <span className="text-[9px] font-bold tracking-[0.3em] text-white/35 uppercase">
          Scroll
        </span>
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-9 rounded-full border border-white/20 flex justify-center p-1.5"
        >
          <span className="w-1 h-1.5 bg-white/60 rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}

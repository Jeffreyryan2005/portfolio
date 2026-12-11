"use client";

import { useState } from "react";
import {
  User,
  Code2,
  Briefcase,
  GraduationCap,
  MapPin,
  Mail,
  ArrowUpRight,
  Check,
  Copy,
} from "lucide-react";
import {
  siteConfig,
  skillsData,
  experienceData,
  aboutData,
  educationData,
} from "@/lib/data";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";

export function BentoGridSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  const primaryDegree = educationData[0];

  return (
    <section
      id="about"
      className="relative w-full overflow-hidden py-16 md:py-24 px-6 bg-[#030303] scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div
            data-tour-section="about"
            data-tour-label="<About.Header />"
            className="mb-14 w-fit max-w-full"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white font-[family-name:var(--font-space-grotesk)] mb-4">
              About Me.
            </h2>
            <p className="text-white/55 max-w-2xl text-lg">
              A glimpse into my background, engineering stack, and experience.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 items-stretch">
          {/* Main About Tile */}
          <Reveal className="md:col-span-2 md:row-span-2 flex" delay={0.1}>
            <div
              data-tour-section="about"
              data-tour-label="<Bio.Card />"
              className="w-full h-full flex"
            >
              <SpotlightCard className="w-full h-full p-7 sm:p-8 flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center mb-6 border border-indigo-500/20">
                  <User className="text-indigo-400" size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">The Developer</h3>
                <p className="text-white/60 leading-relaxed text-sm md:text-base whitespace-pre-line">
                  {aboutData.description}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 mt-8">
                <div className="flex items-center gap-2 text-xs font-medium text-white/60 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
                  <MapPin size={14} className="text-cyan-400" /> {siteConfig.location}
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 text-xs font-medium text-white/70 bg-white/5 hover:bg-white/10 hover:text-white px-3 py-1.5 rounded-full border border-white/10 transition-colors cursor-pointer"
                  title="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check size={14} className="text-emerald-400" />
                      <span className="text-emerald-300">Copied {siteConfig.email}</span>
                    </>
                  ) : (
                    <>
                      <Mail size={14} className="text-cyan-400" />
                      <span>{siteConfig.email}</span>
                      <Copy size={12} className="opacity-60" />
                    </>
                  )}
                </button>
              </div>
            </SpotlightCard>
            </div>
          </Reveal>

          {/* Current Role Tile */}
          <Reveal className="md:col-span-1 lg:col-span-2 flex" delay={0.2}>
            <div
              data-tour-section="about"
              data-tour-label="<Focus.Card />"
              className="w-full h-full flex"
            >
              <SpotlightCard className="w-full h-full p-7 sm:p-8 flex flex-col justify-center relative overflow-hidden group">
              <div className="absolute right-0 top-0 w-64 h-64 bg-gradient-to-br from-cyan-500/10 to-transparent blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />
              <Briefcase className="text-cyan-400 mb-4" size={24} />
              <h3 className="text-white/50 text-xs uppercase tracking-wider mb-2">
                Recent Engineering Role
              </h3>
              <p className="text-xl md:text-2xl font-semibold text-white leading-tight pr-10">
                {experienceData[0].role} <br />
                <span style={{ color: "var(--accent-primary)" }}>
                  @ {experienceData[0].company}
                </span>
              </p>
              <a
                href="#experience"
                aria-label="View work experience"
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 group-hover:bg-white/10 group-hover:text-white transition-all"
              >
                <ArrowUpRight size={18} />
              </a>
            </SpotlightCard>
            </div>
          </Reveal>

          {/* Core Skills Tile */}
          <Reveal className="md:col-span-2 lg:col-span-1 flex" delay={0.3}>
            <div
              data-tour-section="about"
              data-tour-label="<Stack.Card />"
              className="w-full h-full flex"
            >
              <SpotlightCard className="w-full h-full p-7 flex flex-col justify-between">
              <div>
                <Code2 className="text-purple-400 mb-5" size={24} />
                <h3 className="text-xl font-bold text-white mb-5">Tech Arsenal</h3>
                <div className="flex flex-wrap gap-2">
                  {skillsData
                    .flatMap((c) => c.skills)
                    .slice(0, 14)
                    .map((skill) => (
                      <span
                        key={skill.name}
                        className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-lg text-xs font-medium text-white/75 hover:text-white hover:border-white/25 transition-colors"
                      >
                        {skill.name}
                      </span>
                    ))}
                </div>
              </div>
              <a
                href="#skills"
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                <span>View full stack</span>
                <ArrowUpRight size={13} />
              </a>
            </SpotlightCard>
            </div>
          </Reveal>

          {/* Education Tile */}
          <Reveal className="md:col-span-1 lg:col-span-1 flex" delay={0.4}>
            <div
              data-tour-section="about"
              data-tour-label="<Education.Card />"
              className="w-full h-full flex"
            >
              <SpotlightCard className="w-full h-full p-7 flex flex-col justify-center">
              <GraduationCap className="text-fuchsia-400 mb-4" size={24} />
              <h3 className="text-white/50 text-xs uppercase tracking-wider mb-2">
                Education
              </h3>
              <p className="text-lg font-semibold text-white leading-snug">
                {primaryDegree.degree}
              </p>
              <p className="text-xs text-white/55 mt-1.5">
                {primaryDegree.institution}
              </p>
              <div className="flex items-center gap-2 mt-3 text-xs font-mono">
                <span className="text-fuchsia-400">{primaryDegree.duration}</span>
                <span className="text-white/30">·</span>
                <span className="text-cyan-400">{primaryDegree.grade}</span>
              </div>
            </SpotlightCard>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

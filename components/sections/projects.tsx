"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import {
  CheckCircle2,
  ExternalLink,
  Layers,
  Lock,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { projectsData, type Project } from "@/lib/data";
import { cn } from "@/lib/utils";
import { KineticHeading } from "@/components/ui/kinetic-heading";

function TriagePreviewBackdrop() {
  return (
    <div
      className="absolute inset-0 overflow-hidden opacity-45 group-hover:opacity-65 transition-opacity duration-500 pointer-events-none select-none"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(245,158,11,0.18),transparent_50%),radial-gradient(circle_at_20%_30%,rgba(6,182,212,0.14),transparent_45%)]" />
      <div className="absolute right-6 top-6 hidden sm:flex flex-col gap-2.5 w-[340px] rounded-2xl border border-white/10 bg-[#0b0d14]/90 p-4 font-mono text-[11px] shadow-2xl">
        <div className="flex items-center justify-between text-white/60 border-b border-white/10 pb-2">
          <span>nlp_triage_pipeline.py</span>
          <span className="text-amber-400">VISAI &apos;26 #1</span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-white/[0.04] px-3 py-2 border border-white/5">
          <span className="text-white/80">Invoice discrepancy #402</span>
          <span className="rounded bg-rose-500/20 px-2 py-0.5 text-[10px] text-rose-300">
            URGENT · BILLING
          </span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-white/[0.04] px-3 py-2 border border-white/5">
          <span className="text-white/80">OAuth webhook timeout</span>
          <span className="rounded bg-cyan-500/20 px-2 py-0.5 text-[10px] text-cyan-300">
            P1 · ENGINEERING
          </span>
        </div>
        <div className="flex items-center justify-between text-[10px] text-white/50 pt-1">
          <span>TF-IDF + VADER + scikit-learn</span>
          <span className="text-emerald-400">Routed automatically</span>
        </div>
      </div>
    </div>
  );
}

function CelebrationPreviewBackdrop() {
  return (
    <div
      className="absolute inset-0 overflow-hidden opacity-45 group-hover:opacity-65 transition-opacity duration-500 pointer-events-none select-none"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(99,102,241,0.22),transparent_50%),radial-gradient(circle_at_30%_25%,rgba(59,130,246,0.14),transparent_45%)]" />
      <div className="absolute right-5 top-5 hidden sm:flex flex-col gap-2 w-[260px] rounded-2xl border border-white/10 bg-[#0b0d16]/90 p-3.5 font-mono text-[10px] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <span className="text-indigo-300">Gemini 2.5 Flash</span>
          <span className="text-emerald-400">120/120 PASS</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-white/[0.04] p-2 border border-white/5">
            <div className="text-white/45">Budget Drift</div>
            <div className="text-cyan-300 font-semibold mt-0.5">Tracked Live</div>
          </div>
          <div className="rounded-lg bg-white/[0.04] p-2 border border-white/5">
            <div className="text-white/45">Security</div>
            <div className="text-emerald-300 font-semibold mt-0.5">Zod + CSP</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PremiumProjectCard({
  project,
  index,
  onOpenCaseStudy,
}: {
  project: Project;
  index: number;
  onOpenCaseStudy: (project: Project) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const isFeatured = index === 0;

  return (
    <motion.article
      ref={cardRef}
      data-tour-section="projects"
      data-tour-label={`<Project.${project.title.split(" ")[0]} />`}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      viewport={{ once: true, margin: "-8%" }}
      className={cn(
        "group relative overflow-hidden rounded-[2rem] bg-[#06070b] transition-all duration-500 w-full flex flex-col justify-end",
        "border border-white/10 hover:border-cyan-400/30",
        "hover:shadow-[0_30px_80px_-20px_rgba(6,182,212,0.12)]",
        isFeatured
          ? "min-h-[430px] lg:min-h-[470px] col-span-1 md:col-span-2"
          : "min-h-[430px] col-span-1"
      )}
    >
      {/* Background Visual Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden rounded-[2rem]">
        {project.image ? (
          <motion.div
            style={{ y }}
            className="absolute -top-[6%] left-0 w-full h-[112%] opacity-40 transition-all duration-700 group-hover:scale-105 group-hover:opacity-55"
          >
            <Image
              src={project.image}
              alt={`${project.title} interface preview`}
              fill
              sizes={isFeatured ? "(max-width: 768px) 100vw, 1200px" : "(max-width: 768px) 100vw, 600px"}
              className="object-cover object-top"
            />
          </motion.div>
        ) : project.previewType === "triage" ? (
          <TriagePreviewBackdrop />
        ) : (
          <CelebrationPreviewBackdrop />
        )}

        {/* High-contrast protective scrim so copy always stays crisp */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#05060a] via-[#05060a]/88 to-[#05060a]/35" />
      </div>

      {/* Foreground Content */}
      <div
        className={cn(
          "relative z-10 flex flex-col justify-between h-full",
          isFeatured ? "p-7 sm:p-11" : "p-6 sm:p-8"
        )}
      >
        {/* Top Status Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.live ? (
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live App
              </span>
            ) : project.privateRepo ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 border border-amber-400/30 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-amber-300">
                <Trophy size={11} />
                1st Place · Private Repo
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-cyan-300">
                <Sparkles size={11} />
                Open Source
              </span>
            )}
            <span className="text-xs font-medium text-white/60 tracking-wide">
              {project.tagline}
            </span>
          </div>
        </div>

        <div className="mt-auto">
          <h3
            className={cn(
              "font-bold text-white font-[family-name:var(--font-space-grotesk)] mb-3 tracking-tight",
              isFeatured ? "text-3xl sm:text-5xl" : "text-2xl sm:text-3xl"
            )}
          >
            {project.title}
          </h3>

          <p className="text-sm sm:text-base text-white/70 max-w-2xl mb-5 leading-relaxed">
            {project.description}
          </p>

          {/* Key Highlights */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-5">
            {project.stats.map((stat, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/80" />
                <span className="text-[11px] font-semibold tracking-wide text-white/75 uppercase">
                  {stat}
                </span>
              </div>
            ))}
          </div>

          {/* Tech Stack + Actions */}
          <div className="flex flex-col gap-4 pt-2">
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-white/[0.07] border border-white/10 px-2.5 py-1 text-[11px] font-medium tracking-wide text-white/80"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onOpenCaseStudy(project)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-medium text-white/85 transition-colors hover:bg-white/15 hover:border-cyan-400/40 cursor-pointer"
              >
                <Layers size={13} className="text-cyan-400" />
                Case Study
              </button>

              {project.privateRepo && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-white/50">
                  <Lock size={12} />
                  Private
                </span>
              )}

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-medium text-white/85 transition-all hover:bg-white/15 hover:border-white/30 hover:text-white"
                >
                  <GithubIcon size={14} />
                  Code
                </a>
              )}

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white text-black px-4 py-2 text-xs font-bold transition-transform hover:scale-105"
                >
                  <ExternalLink size={14} />
                  Live Demo
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function CaseStudyModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-3xl border border-white/15 bg-[#0a0c12] p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="absolute right-5 top-5 rounded-full border border-white/15 bg-white/5 p-2 text-white/70 hover:bg-white/15 hover:text-white transition-colors"
            >
              <X size={16} />
            </button>

            <div className="pr-10">
              <p className="font-mono text-xs uppercase tracking-widest text-cyan-400 mb-2">
                Engineering Case Study
              </p>
              <h3
                id="case-study-title"
                className="text-2xl sm:text-3xl font-bold text-white font-[family-name:var(--font-space-grotesk)]"
              >
                {project.title}
              </h3>
              <p className="text-sm text-white/60 mt-1">{project.tagline}</p>
            </div>

            <div className="mt-6 space-y-5">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <h4 className="text-xs font-mono uppercase tracking-wider text-white/50 mb-1.5">
                  01 · Problem
                </h4>
                <p className="text-sm text-white/80 leading-relaxed">
                  {project.caseStudy.problem}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <h4 className="text-xs font-mono uppercase tracking-wider text-white/50 mb-1.5">
                  02 · Architecture
                </h4>
                <p className="text-sm text-white/80 leading-relaxed">
                  {project.caseStudy.architecture}
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.05] p-4">
                <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-300 mb-1.5 flex items-center gap-1.5">
                  <CheckCircle2 size={13} />
                  03 · Outcome
                </h4>
                <p className="text-sm text-white/85 leading-relaxed">
                  {project.caseStudy.outcome}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-mono text-white/80"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 pt-5 border-t border-white/10">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-black hover:bg-cyan-50 transition-colors"
                >
                  <ExternalLink size={14} />
                  Open Live Demo
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-xs font-medium text-white hover:bg-white/10 transition-colors"
                >
                  <GithubIcon size={14} />
                  View Repository
                </a>
              )}
              {project.privateRepo && (
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-500/10 px-4 py-2 text-xs text-amber-300">
                  <Lock size={13} />
                  Private Repository (Hackathon Winning Build)
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section
      id="projects"
      className="relative w-full overflow-hidden py-16 md:py-24 px-6 bg-[#030303] scroll-mt-24"
    >
      <div className="mx-auto max-w-[85rem]">
        <div
          data-tour-section="projects"
          data-tour-label="<Projects.Header />"
          className="mb-16 flex flex-col items-start text-left w-fit max-w-full"
        >
          <KineticHeading
            as="h2"
            className="text-4xl md:text-6xl font-bold text-white font-[family-name:var(--font-space-grotesk)] tracking-tighter mb-6"
          >
            Selected Works.
          </KineticHeading>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.25, 1, 0.5, 1] }}
            viewport={{ once: true }}
            className="text-lg text-white/55 max-w-xl font-light leading-relaxed"
          >
            Production web platforms, AI triage engines, and graph visualizers — click any project&apos;s Case Study to inspect the architecture.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {projectsData.map((project, i) => (
            <PremiumProjectCard
              key={project.id}
              project={project}
              index={i}
              onOpenCaseStudy={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

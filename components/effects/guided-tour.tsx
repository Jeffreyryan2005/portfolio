"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Compass, Pause, Play, X } from "lucide-react";

interface GuidedTourProps {
  active: boolean;
  onExit: () => void;
}

interface TourStop {
  id: string;
  label: string;
  subtitle: string;
  color: string;
}

const TOUR_STOPS: TourStop[] = [
  { id: "hero", label: "Intro", subtitle: "Software Developer & AI Builder", color: "#22d3ee" },
  { id: "about", label: "About Me", subtitle: "4 Internships · B.E. CSE (7.6 CGPA)", color: "#8b5cf6" },
  { id: "experience", label: "Experience", subtitle: "Zoho · AdroIT · Infosys · Digisailor", color: "#06b6d4" },
  { id: "projects", label: "Projects", subtitle: "VISAI #1 · CelebrationAI · MarketGap · SkillForge", color: "#f59e0b" },
  { id: "skills", label: "Skills", subtitle: "Full-Stack, Cloud & Applied ML", color: "#34d399" },
  { id: "achievements", label: "Recognition", subtitle: "Hackathon Wins & NPTEL/AWS Certs", color: "#ec4899" },
  { id: "contact", label: "Contact", subtitle: "Interactive JR.DEV Swarm & Direct Reach", color: "#22d3ee" },
];

const TOUR_CURSORS = [
  { id: "t1", label: "tour-guide", color: "#22d3ee" },
  { id: "t2", label: "inspector", color: "#8b5cf6" },
  { id: "t3", label: "layout-sync", color: "#10b981" },
];

interface HighlightRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

export function GuidedTour({ active, onExit }: GuidedTourProps) {
  const prefersReducedMotion = useReducedMotion();
  const [stepIndex, setStepIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [highlightRect, setHighlightRect] = useState<HighlightRect | null>(null);

  const currentStop = TOUR_STOPS[stepIndex] ?? TOUR_STOPS[0];

  const measureCurrentSection = useCallback((sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (!section) return;
    const inner = (section.querySelector(".mx-auto") as HTMLElement | null) || section;
    const rect = inner.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const top = Math.max(76, rect.top - 8);
    const bottom = Math.min(vh - 86, rect.bottom + 8);
    const height = Math.max(120, bottom - top);
    const left = Math.max(12, rect.left - 8);
    const width = Math.min(vw - left - 12, rect.width + 16);
    setHighlightRect({ top, left, width, height });
  }, []);

  // Scroll to active step when stepIndex or active changes
  useEffect(() => {
    if (!active) return;
    const target = document.getElementById(currentStop.id);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }

    const m1 = setTimeout(() => measureCurrentSection(currentStop.id), 450);
    const m2 = setTimeout(() => measureCurrentSection(currentStop.id), 900);
    const onResize = () => measureCurrentSection(currentStop.id);
    window.addEventListener("resize", onResize);

    return () => {
      clearTimeout(m1);
      clearTimeout(m2);
      window.removeEventListener("resize", onResize);
    };
  }, [active, currentStop.id, measureCurrentSection, prefersReducedMotion]);

  // Reset to step 0 when tour starts
  useEffect(() => {
    if (!active) return;
    const resetTimer = setTimeout(() => {
      setStepIndex(0);
      setPaused(false);
    }, 0);
    return () => clearTimeout(resetTimer);
  }, [active]);

  // Auto-advance timer (2.8s per section unless paused)
  useEffect(() => {
    if (!active || paused) return;
    const advance = setTimeout(() => {
      if (stepIndex < TOUR_STOPS.length - 1) {
        setStepIndex((prev) => prev + 1);
      } else {
        onExit();
      }
    }, 2800);
    return () => clearTimeout(advance);
  }, [active, paused, stepIndex, onExit]);

  // Yield immediately to human interaction (zero scroll hijack)
  useEffect(() => {
    if (!active) return;

    const pauseOnUserScroll = () => {
      setPaused(true);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onExit();
    };

    window.addEventListener("wheel", pauseOnUserScroll, { passive: true });
    window.addEventListener("touchmove", pauseOnUserScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("wheel", pauseOnUserScroll);
      window.removeEventListener("touchmove", pauseOnUserScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [active, onExit]);

  const handleNext = () => {
    if (stepIndex < TOUR_STOPS.length - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      onExit();
    }
  };

  return (
    <AnimatePresence>
      {active && (
        <>
          {/* Non-blocking visual wireframe highlight around current section */}
          {highlightRect && !prefersReducedMotion && (
            <motion.div
              key={currentStop.id}
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: paused ? 0.35 : 0.85, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              style={{
                top: highlightRect.top,
                left: highlightRect.left,
                width: highlightRect.width,
                height: highlightRect.height,
                borderColor: currentStop.color,
              }}
              className="pointer-events-none fixed z-30 rounded-2xl border border-dashed"
              aria-hidden="true"
            >
              <span
                className="absolute -top-6 left-2 rounded bg-[#0a0c14]/95 px-2.5 py-0.5 font-mono text-[10px] border whitespace-nowrap"
                style={{ color: currentStop.color, borderColor: `${currentStop.color}55` }}
              >
                &lt;Section id=&quot;{currentStop.id}&quot; /&gt; · {Math.round(highlightRect.width)}×{Math.round(highlightRect.height)}
              </span>

              {/* 3 Tour Cursors orbiting corners cleanly */}
              {!paused &&
                TOUR_CURSORS.map((cursor, idx) => (
                  <motion.div
                    key={cursor.id}
                    initial={{ opacity: 0, x: 24, y: 24 }}
                    animate={{
                      opacity: 1,
                      x:
                        idx === 0
                          ? highlightRect.width - 110
                          : idx === 1
                          ? 24
                          : highlightRect.width * 0.5,
                      y: idx === 0 ? 12 : idx === 1 ? highlightRect.height - 28 : 10,
                    }}
                    transition={{ duration: 0.8, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-none absolute left-0 top-0"
                  >
                    <svg width="15" height="15" viewBox="0 0 18 18" fill="none">
                      <path
                        d="M2 1.5L15.5 7.5L9.2 9.6L7.2 15.8L2 1.5Z"
                        fill={cursor.color}
                        stroke="#030303"
                        strokeWidth="1.2"
                      />
                    </svg>
                    <span
                      className="ml-2.5 -mt-1 inline-block rounded-full px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#030303] whitespace-nowrap"
                      style={{ backgroundColor: cursor.color }}
                    >
                      {cursor.label}
                    </span>
                  </motion.div>
                ))}
            </motion.div>
          )}

          {/* Compact floating tour bar (never covers whole screen, easily dismissible) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-5 left-1/2 z-[75] flex -translate-x-1/2 items-center gap-2 sm:gap-3 rounded-full border border-white/15 bg-[#090b12]/95 px-3.5 py-2 shadow-2xl backdrop-blur-xl max-w-[94vw]"
            role="region"
            aria-label="Guided tour controls"
          >
            <div className="flex items-center gap-2 pr-1">
              <Compass size={14} style={{ color: currentStop.color }} className="shrink-0" />
              <div className="flex items-center gap-1.5 font-mono text-xs whitespace-nowrap">
                <span className="text-white font-semibold">
                  {stepIndex + 1}/{TOUR_STOPS.length}
                </span>
                <span className="text-white/40">·</span>
                <span className="text-white/90">{currentStop.label}</span>
                <span className="hidden md:inline text-white/45 text-[11px]">
                  — {currentStop.subtitle}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPaused((prev) => !prev)}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-white/85 hover:bg-white/15 cursor-pointer"
                aria-label={paused ? "Resume guided tour" : "Pause guided tour"}
              >
                {paused ? <Play size={11} className="fill-current" /> : <Pause size={11} />}
                <span className="hidden sm:inline">{paused ? "Resume" : "Pause"}</span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-white/85 hover:bg-white/15 cursor-pointer"
                aria-label="Next tour section"
              >
                <span className="hidden sm:inline">
                  {stepIndex === TOUR_STOPS.length - 1 ? "Finish" : "Next"}
                </span>
                <ArrowRight size={11} />
              </button>

              <button
                type="button"
                onClick={onExit}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                aria-label="Exit guided tour"
              >
                <span className="hidden sm:inline">Exit</span>
                <X size={11} />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

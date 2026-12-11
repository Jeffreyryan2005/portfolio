"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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
  { id: "about", label: "About Me", subtitle: "4 Internships · B.E. CSE (7.6 CGPA)", color: "#38bdf8" },
  { id: "experience", label: "Experience", subtitle: "Zoho · AdroIT · Infosys · Digisailor", color: "#22d3ee" },
  { id: "projects", label: "Projects", subtitle: "VISAI #1 · CelebrationAI · MarketGap · SkillForge", color: "#fbbf24" },
  { id: "skills", label: "Skills", subtitle: "Full-Stack, Cloud & Applied ML", color: "#34d399" },
  { id: "achievements", label: "Recognition", subtitle: "Hackathon Wins & NPTEL/AWS Certs", color: "#a78bfa" },
  { id: "contact", label: "Contact", subtitle: "Interactive JR.DEV Swarm & Direct Reach", color: "#38bdf8" },
];

const TOUR_CURSORS = [
  { id: "t1", label: "layout", color: "#38bdf8" },
  { id: "t2", label: "type", color: "#a78bfa" },
  { id: "t3", label: "copy", color: "#34d399" },
  { id: "t4", label: "color", color: "#fbbf24" },
  { id: "t5", label: "motion", color: "#f472b6" },
];

interface ActiveBox {
  key: string;
  label: string;
  top: number;
  left: number;
  width: number;
  height: number;
  rawWidth: number;
  rawHeight: number;
  color: string;
  labelInside: boolean;
}

export function GuidedTour({ active, onExit }: GuidedTourProps) {
  const prefersReducedMotion = useReducedMotion();
  const [sectionIndex, setSectionIndex] = useState(0);
  const [itemIndex, setItemIndex] = useState(-1);
  const [paused, setPaused] = useState(false);
  const [fastMode, setFastMode] = useState(false);
  const [activeBox, setActiveBox] = useState<ActiveBox | null>(null);
  const activeElementRef = useRef<HTMLElement | null>(null);

  const currentStop = TOUR_STOPS[sectionIndex] ?? TOUR_STOPS[0];

  const cleanupTourDom = useCallback(() => {
    if (typeof document === "undefined") return;
    delete document.documentElement.dataset.tourActive;
    document.querySelectorAll<HTMLElement>("[data-tour-section]").forEach((el) => {
      delete el.dataset.tourState;
    });
  }, []);

  const markSectionBuilt = useCallback((sectionId: string) => {
    document
      .querySelectorAll<HTMLElement>(`[data-tour-section="${sectionId}"]`)
      .forEach((el) => {
        el.dataset.tourState = "built";
      });
  }, []);

  const measureElement = useCallback(
    (el: HTMLElement, stop: TourStop, idx: number) => {
      const rect = el.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      const vw = window.innerWidth;
      const padX = 8;
      const padY = 6;
      const left = Math.max(8, rect.left - padX);
      const top = rect.top - padY;
      const width = Math.min(vw - left - 8, rect.width + padX * 2);
      const height = rect.height + padY * 2;
      const label = el.dataset.tourLabel || `<${stop.label} />`;

      setActiveBox({
        key: `${stop.id}-${idx}`,
        label: `${label} · ${Math.round(rect.width)}×${Math.round(rect.height)}`,
        top,
        left,
        width,
        height,
        rawWidth: Math.round(rect.width),
        rawHeight: Math.round(rect.height),
        color: stop.color,
        labelInside: top < 96,
      });
    },
    []
  );

  // Initialize pending skeleton states when tour starts, clean up on exit
  useEffect(() => {
    if (!active) {
      cleanupTourDom();
      return;
    }

    if (prefersReducedMotion) {
      document.getElementById("about")?.scrollIntoView({ behavior: "auto", block: "start" });
      return;
    }

    document.documentElement.dataset.tourActive = "true";
    document.querySelectorAll<HTMLElement>("[data-tour-section]").forEach((el) => {
      el.dataset.tourState = "pending";
    });

    const resetTimer = setTimeout(() => {
      setSectionIndex(0);
      setItemIndex(-1);
      setPaused(false);
      setActiveBox(null);
    }, 0);

    return () => {
      clearTimeout(resetTimer);
      cleanupTourDom();
    };
  }, [active, prefersReducedMotion, cleanupTourDom]);

  // Step 1 of each section: smooth-scroll section into view, then start building item 0
  useEffect(() => {
    if (!active || prefersReducedMotion) return;

    const sectionEl = document.getElementById(currentStop.id);
    if (sectionEl) {
      sectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    const startItemsTimer = setTimeout(() => {
      setItemIndex(0);
    }, fastMode ? 360 : 580);

    return () => clearTimeout(startItemsTimer);
  }, [active, sectionIndex, currentStop.id, prefersReducedMotion, fastMode]);

  // Step 2: Build each element sequentially with exact Figma box + cursor swarm
  useEffect(() => {
    if (!active || paused || itemIndex < 0 || prefersReducedMotion) return;

    const items = Array.from(
      document.querySelectorAll<HTMLElement>(`[data-tour-section="${currentStop.id}"]`)
    );

    if (itemIndex >= items.length) {
      // Section complete: pause briefly to admire built section, then move to next section
      const clearTimer = setTimeout(() => setActiveBox(null), 120);
      const nextSectionTimer = setTimeout(() => {
        if (sectionIndex < TOUR_STOPS.length - 1) {
          setItemIndex(-1);
          setSectionIndex((prev) => prev + 1);
        } else {
          cleanupTourDom();
          onExit();
        }
      }, fastMode ? 450 : 850);

      return () => {
        clearTimeout(clearTimer);
        clearTimeout(nextSectionTimer);
      };
    }

    const el = items[itemIndex];
    activeElementRef.current = el;
    el.dataset.tourState = "building";

    // Gently keep tall sections (like Projects) inside viewport without fighting user
    const rect = el.getBoundingClientRect();
    if (rect.top < 84 || rect.bottom > window.innerHeight - 92) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    const measureDelay = rect.top < 84 || rect.bottom > window.innerHeight - 92 ? 240 : 30;
    const mTimer = setTimeout(() => measureElement(el, currentStop, itemIndex), measureDelay);

    const buildDuration = fastMode ? 240 : 420;
    const snapTimer = setTimeout(() => {
      el.dataset.tourState = "built";
    }, measureDelay + Math.round(buildDuration * 0.72));

    const nextItemTimer = setTimeout(() => {
      setItemIndex((prev) => prev + 1);
    }, measureDelay + buildDuration);

    return () => {
      clearTimeout(mTimer);
      clearTimeout(snapTimer);
      clearTimeout(nextItemTimer);
    };
  }, [
    active,
    paused,
    itemIndex,
    sectionIndex,
    currentStop,
    prefersReducedMotion,
    fastMode,
    measureElement,
    cleanupTourDom,
    onExit,
  ]);

  // Keep measured box locked onto active element across smooth-scroll frames & resizes
  useEffect(() => {
    if (!active) return;
    let rafId = 0;
    const syncPosition = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (activeElementRef.current && itemIndex >= 0) {
          measureElement(activeElementRef.current, currentStop, itemIndex);
        }
      });
    };
    window.addEventListener("scroll", syncPosition, { passive: true });
    window.addEventListener("resize", syncPosition);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", syncPosition);
      window.removeEventListener("resize", syncPosition);
    };
  }, [active, currentStop, itemIndex, measureElement]);

  // Zero-hijack safeguard: manual wheel/touch immediately pauses & unlocks all sections
  useEffect(() => {
    if (!active) return;

    const handleUserScroll = () => {
      setPaused(true);
      setActiveBox(null);
      cleanupTourDom();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        cleanupTourDom();
        onExit();
      }
    };

    window.addEventListener("wheel", handleUserScroll, { passive: true });
    window.addEventListener("touchmove", handleUserScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("wheel", handleUserScroll);
      window.removeEventListener("touchmove", handleUserScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [active, cleanupTourDom, onExit]);

  const handleTogglePause = () => {
    if (paused) {
      // Resume cleanly onto current section
      document.documentElement.dataset.tourActive = "true";
      for (let i = 0; i < sectionIndex; i++) {
        markSectionBuilt(TOUR_STOPS[i].id);
      }
      setPaused(false);
    } else {
      setPaused(true);
      setActiveBox(null);
      cleanupTourDom();
    }
  };

  const handleNextSection = () => {
    markSectionBuilt(currentStop.id);
    setActiveBox(null);
    if (sectionIndex < TOUR_STOPS.length - 1) {
      setPaused(false);
      document.documentElement.dataset.tourActive = "true";
      setItemIndex(-1);
      setSectionIndex((prev) => prev + 1);
    } else {
      cleanupTourDom();
      onExit();
    }
  };

  const handleExit = () => {
    setActiveBox(null);
    cleanupTourDom();
    onExit();
  };

  return (
    <AnimatePresence>
      {active && (
        <>
          {/* Exact Per-Element Figma Construction Box + Cursor Swarm */}
          {activeBox && !paused && !prefersReducedMotion && (
            <motion.div
              key={activeBox.key}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              style={{
                top: activeBox.top,
                left: activeBox.left,
                width: activeBox.width,
                height: activeBox.height,
                borderColor: activeBox.color,
              }}
              className="pointer-events-none fixed z-40 rounded-2xl border border-dashed shadow-[0_0_25px_-6px_rgba(56,189,248,0.25)]"
              aria-hidden="true"
            >
              {/* Figma corner anchor squares */}
              <span className="absolute -left-1 -top-1 h-2 w-2 border border-current bg-[#030303]" style={{ color: activeBox.color }} />
              <span className="absolute -right-1 -top-1 h-2 w-2 border border-current bg-[#030303]" style={{ color: activeBox.color }} />
              <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-current bg-[#030303]" style={{ color: activeBox.color }} />
              <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-current bg-[#030303]" style={{ color: activeBox.color }} />

              {/* Exact measured dimension pill */}
              <span
                className={`absolute left-0 rounded bg-[#080a10]/95 px-2 py-0.5 font-mono text-[10px] border whitespace-nowrap ${
                  activeBox.labelInside ? "top-1.5 left-2" : "-top-6"
                }`}
                style={{ color: activeBox.color, borderColor: `${activeBox.color}66` }}
              >
                {activeBox.label}
              </span>

              {/* 5 Multiplayer Cursors actively snapping onto this element */}
              {TOUR_CURSORS.map((cursor, idx) => {
                const targetX =
                  idx === 0
                    ? Math.min(activeBox.width - 68, activeBox.width * 0.78)
                    : idx === 1
                    ? activeBox.width * 0.14
                    : idx === 2
                    ? activeBox.width * 0.48
                    : idx === 3
                    ? Math.min(activeBox.width - 74, activeBox.width * 0.88)
                    : activeBox.width * 0.28;
                const targetY =
                  idx === 0
                    ? 12
                    : idx === 1
                    ? Math.max(12, activeBox.height - 24)
                    : idx === 2
                    ? activeBox.height * 0.42
                    : idx === 3
                    ? Math.max(18, activeBox.height - 28)
                    : 18;

                return (
                  <motion.div
                    key={cursor.id}
                    initial={{
                      x: targetX + (idx % 2 === 0 ? 48 : -44),
                      y: targetY + (idx < 2 ? -28 : 28),
                      opacity: 0,
                    }}
                    animate={{ x: targetX, y: targetY, opacity: 1 }}
                    transition={{ duration: fastMode ? 0.18 : 0.28, ease: [0.22, 1, 0.36, 1] }}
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
                      className="ml-2.5 -mt-1 inline-block rounded-full px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#030303] whitespace-nowrap shadow"
                      style={{ backgroundColor: cursor.color }}
                    >
                      {cursor.label}
                    </span>
                  </motion.div>
                );
              })}
            </motion.div>
          )}

          {/* Compact floating tour bar */}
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
                  {sectionIndex + 1}/{TOUR_STOPS.length}
                </span>
                <span className="text-white/40">·</span>
                <span className="text-white/90">{currentStop.label}</span>
                <span className="hidden lg:inline text-white/45 text-[11px]">
                  — {currentStop.subtitle}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setFastMode((prev) => !prev)}
                className={`rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                  fastMode
                    ? "border-cyan-400/50 bg-cyan-500/20 text-cyan-200"
                    : "border-white/15 bg-white/5 text-white/75 hover:bg-white/15"
                }`}
                aria-label="Toggle tour speed"
                title="Toggle 1x / 2x swarm build speed"
              >
                {fastMode ? "2x" : "1x"}
              </button>

              <button
                type="button"
                onClick={handleTogglePause}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-white/85 hover:bg-white/15 cursor-pointer"
                aria-label={paused ? "Resume guided tour" : "Pause guided tour"}
              >
                {paused ? <Play size={11} className="fill-current" /> : <Pause size={11} />}
                <span className="hidden sm:inline">{paused ? "Resume" : "Pause"}</span>
              </button>

              <button
                type="button"
                onClick={handleNextSection}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-white/85 hover:bg-white/15 cursor-pointer"
                aria-label="Next tour section"
              >
                <span className="hidden sm:inline">
                  {sectionIndex === TOUR_STOPS.length - 1 ? "Finish" : "Next"}
                </span>
                <ArrowRight size={11} />
              </button>

              <button
                type="button"
                onClick={handleExit}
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

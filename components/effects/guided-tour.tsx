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
  { id: "about", label: "About Me", subtitle: "4 Internships · B.E. CSE (7.6 CGPA)", color: "#3b82f6" },
  { id: "experience", label: "Experience", subtitle: "Zoho · AdroIT · Infosys · Digisailor", color: "#3b82f6" },
  { id: "projects", label: "Projects", subtitle: "VISAI #1 · CelebrationAI · MarketGap · SkillForge", color: "#3b82f6" },
  { id: "skills", label: "Skills", subtitle: "Full-Stack, Cloud & Applied ML", color: "#3b82f6" },
  { id: "achievements", label: "Recognition", subtitle: "Hackathon Wins & NPTEL/AWS Certs", color: "#3b82f6" },
  { id: "contact", label: "Contact", subtitle: "Interactive JR.DEV Swarm & Direct Reach", color: "#3b82f6" },
];

interface SwarmAgent {
  id: string;
  label?: string;
  color: string;
}

const TOUR_AGENTS: SwarmAgent[] = [
  { id: "a1", label: "layout", color: "#ef4444" },
  { id: "a2", label: "type", color: "#f59e0b" },
  { id: "a3", label: "copy", color: "#34d399" },
  { id: "a4", label: "pixels", color: "#38bdf8" },
  { id: "a5", label: "color", color: "#eab308" },
  { id: "a6", label: "motion", color: "#2dd4bf" },
  { id: "a7", color: "#a78bfa" },
  { id: "a8", color: "#f472b6" },
  { id: "a9", color: "#60a5fa" },
  { id: "a10", color: "#fb923c" },
  { id: "a11", color: "#4ade80" },
  { id: "a12", color: "#c084fc" },
  { id: "a13", color: "#22d3ee" },
  { id: "a14", color: "#f87171" },
];

interface WireframeNode {
  key: string;
  top: number;
  left: number;
  width: number;
  height: number;
  dimLabel: string;
  isContainer: boolean;
  delay: number;
}

interface CursorWaypoint {
  id: string;
  label?: string;
  color: string;
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  delay: number;
}

export function GuidedTour({ active, onExit }: GuidedTourProps) {
  const prefersReducedMotion = useReducedMotion();
  const [sectionIndex, setSectionIndex] = useState(0);
  const [stage, setStage] = useState<"scrolling" | "wireframe" | "assembling" | "built">("scrolling");
  const [paused, setPaused] = useState(false);
  const [fastMode, setFastMode] = useState(false);
  const [wireframes, setWireframes] = useState<WireframeNode[]>([]);
  const [cursors, setCursors] = useState<CursorWaypoint[]>([]);

  const currentStop = TOUR_STOPS[sectionIndex] ?? TOUR_STOPS[0];

  const cleanupTourDom = useCallback(() => {
    if (typeof document === "undefined") return;
    delete document.documentElement.dataset.tourActive;
    document.querySelectorAll<HTMLElement>("[data-tour-section]").forEach((el) => {
      delete el.dataset.tourState;
    });
  }, []);

  const setSectionState = useCallback(
    (sectionId: string, state: "pending" | "wireframe" | "assembling" | "built") => {
      document
        .querySelectorAll<HTMLElement>(`[data-tour-section="${sectionId}"]`)
        .forEach((el) => {
          el.dataset.tourState = state;
        });
    },
    []
  );

  // Measure both outer section cards AND nested sub-elements (headings, text blocks, pill rows, buttons)
  const measureSectionWireframes = useCallback((sectionId: string) => {
    const containers = Array.from(
      document.querySelectorAll<HTMLElement>(`[data-tour-section="${sectionId}"]`)
    );
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const collected: WireframeNode[] = [];

    containers.forEach((container, cIdx) => {
      const crect = container.getBoundingClientRect();
      if (crect.width < 20 || crect.height < 16) return;
      if (crect.bottom < 40 || crect.top > vh + 180) return;

      collected.push({
        key: `${sectionId}-c-${cIdx}`,
        top: crect.top,
        left: Math.max(8, crect.left),
        width: Math.min(vw - 16, crect.width),
        height: crect.height,
        dimLabel: `${Math.round(crect.width)} × ${Math.round(crect.height)}`,
        isContainer: true,
        delay: Math.min(0.32, cIdx * 0.04),
      });

      // Collect clean inner leaf/structural blocks so it looks like real nested Figma wireframes
      const subNodes = Array.from(
        container.querySelectorAll<HTMLElement>("h2, h3, h4, p, ul, .flex.flex-wrap")
      );
      let subCount = 0;
      for (const sub of subNodes) {
        if (subCount >= 4) break;
        const srect = sub.getBoundingClientRect();
        if (srect.width < 48 || srect.height < 14) continue;
        // Skip sub-elements virtually identical to container
        if (Math.abs(srect.width - crect.width) < 12 && Math.abs(srect.height - crect.height) < 12) {
          continue;
        }
        if (srect.bottom < 50 || srect.top > vh + 120) continue;

        collected.push({
          key: `${sectionId}-c-${cIdx}-s-${subCount}`,
          top: srect.top,
          left: Math.max(10, srect.left),
          width: Math.min(vw - 20, srect.width),
          height: srect.height,
          dimLabel: `${Math.round(srect.width)} × ${Math.round(srect.height)}`,
          isContainer: false,
          delay: Math.min(0.45, cIdx * 0.04 + subCount * 0.03),
        });
        subCount++;
      }
    });

    setWireframes(collected);

    // Target the 14 swarm cursors across the measured wireframe boxes
    const targets = collected.length > 0 ? collected : [];
    const nextCursors: CursorWaypoint[] = TOUR_AGENTS.map((agent, idx) => {
      const targetBox = targets.length > 0 ? targets[(idx * 2) % targets.length] : null;
      const fallbackX = vw * (0.15 + ((idx * 17) % 70) / 100);
      const fallbackY = vh * (0.2 + ((idx * 23) % 55) / 100);

      const tx = targetBox
        ? Math.min(vw - 75, Math.max(14, targetBox.left + targetBox.width * (0.18 + ((idx * 19) % 70) / 100)))
        : fallbackX;
      const ty = targetBox
        ? Math.min(vh - 90, Math.max(82, targetBox.top + targetBox.height * (0.2 + ((idx * 29) % 65) / 100)))
        : fallbackY;

      const angle = (idx / TOUR_AGENTS.length) * Math.PI * 2;
      const sx = Math.min(vw - 40, Math.max(20, tx + Math.cos(angle) * 160));
      const sy = Math.min(vh - 70, Math.max(80, ty + Math.sin(angle) * 120));

      return {
        id: agent.id,
        label: agent.label,
        color: agent.color,
        sx,
        sy,
        tx,
        ty,
        delay: (idx % 5) * 0.04,
      };
    });

    setCursors(nextCursors);
  }, []);

  // Initialize blank-canvas tour mode when activated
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
      setStage("scrolling");
      setPaused(false);
      setWireframes([]);
      setCursors([]);
    }, 0);

    return () => {
      clearTimeout(resetTimer);
      cleanupTourDom();
    };
  }, [active, prefersReducedMotion, cleanupTourDom]);

  // Orchestrate full section lifecycle: scroll -> blank wireframe -> monochrome assembling -> built -> next
  useEffect(() => {
    if (!active || paused || prefersReducedMotion) return;

    const sectionEl = document.getElementById(currentStop.id);
    if (sectionEl) {
      sectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    // Wait for smooth scroll to settle cleanly over the empty section canvas
    const scrollWait = fastMode ? 420 : 650;
    const wireframeDuration = fastMode ? 550 : 920;
    const assemblingDuration = fastMode ? 420 : 680;
    const builtHoldDuration = fastMode ? 450 : 850;

    const tScrollSettle = setTimeout(() => {
      setSectionState(currentStop.id, "wireframe");
      setStage("wireframe");
      measureSectionWireframes(currentStop.id);
    }, scrollWait);

    const tAssembling = setTimeout(() => {
      setSectionState(currentStop.id, "assembling");
      setStage("assembling");
    }, scrollWait + wireframeDuration);

    const tBuilt = setTimeout(() => {
      setSectionState(currentStop.id, "built");
      setStage("built");
      setWireframes([]);
    }, scrollWait + wireframeDuration + assemblingDuration);

    const tAdvance = setTimeout(() => {
      if (sectionIndex < TOUR_STOPS.length - 1) {
        setStage("scrolling");
        setSectionIndex((prev) => prev + 1);
      } else {
        cleanupTourDom();
        onExit();
      }
    }, scrollWait + wireframeDuration + assemblingDuration + builtHoldDuration);

    return () => {
      clearTimeout(tScrollSettle);
      clearTimeout(tAssembling);
      clearTimeout(tBuilt);
      clearTimeout(tAdvance);
    };
  }, [
    active,
    paused,
    sectionIndex,
    currentStop.id,
    fastMode,
    prefersReducedMotion,
    setSectionState,
    measureSectionWireframes,
    cleanupTourDom,
    onExit,
  ]);

  // Re-sync wireframes on any scroll/resize frames while actively building
  useEffect(() => {
    if (!active || paused || (stage !== "wireframe" && stage !== "assembling")) return;
    let rafId = 0;
    const sync = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => measureSectionWireframes(currentStop.id));
    };
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [active, paused, stage, currentStop.id, measureSectionWireframes]);

  // Zero-hijack safeguard: manual wheel/touch yields immediately and unlocks entire page
  useEffect(() => {
    if (!active) return;

    const handleUserScroll = () => {
      setPaused(true);
      setWireframes([]);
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
      document.documentElement.dataset.tourActive = "true";
      document.querySelectorAll<HTMLElement>("[data-tour-section]").forEach((el) => {
        el.dataset.tourState = "pending";
      });
      for (let i = 0; i < sectionIndex; i++) {
        setSectionState(TOUR_STOPS[i].id, "built");
      }
      setPaused(false);
    } else {
      setPaused(true);
      setWireframes([]);
      cleanupTourDom();
    }
  };

  const handleNextSection = () => {
    setSectionState(currentStop.id, "built");
    setWireframes([]);
    if (sectionIndex < TOUR_STOPS.length - 1) {
      setPaused(false);
      document.documentElement.dataset.tourActive = "true";
      setStage("scrolling");
      setSectionIndex((prev) => prev + 1);
    } else {
      cleanupTourDom();
      onExit();
    }
  };

  const handleExit = () => {
    setWireframes([]);
    cleanupTourDom();
    onExit();
  };

  const showOverlay = active && !paused && !prefersReducedMotion && (stage === "wireframe" || stage === "assembling");

  return (
    <AnimatePresence>
      {active && (
        <>
          {/* Nested Figma Wireframe Skeletons + 14-Cursor Swarm Overlay */}
          {showOverlay && (
            <div
              className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
              aria-hidden="true"
            >
              {wireframes.map((wf) => (
                <motion.div
                  key={wf.key}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: stage === "assembling" ? 0.55 : 1, scale: 1 }}
                  transition={{ duration: 0.25, delay: wf.delay, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    top: wf.top,
                    left: wf.left,
                    width: wf.width,
                    height: wf.height,
                  }}
                  className={`fixed border ${
                    wf.isContainer
                      ? "border-[#3b82f6]/80 bg-[#3b82f6]/[0.03] rounded-xl"
                      : "border-[#38bdf8]/55 border-dashed bg-white/[0.015] rounded-md"
                  }`}
                >
                  {/* White Figma corner square handles */}
                  <span className="absolute -left-[3px] -top-[3px] h-1.5 w-1.5 bg-white border border-[#3b82f6]" />
                  <span className="absolute -right-[3px] -top-[3px] h-1.5 w-1.5 bg-white border border-[#3b82f6]" />
                  <span className="absolute -bottom-[3px] -left-[3px] h-1.5 w-1.5 bg-white border border-[#3b82f6]" />
                  <span className="absolute -bottom-[3px] -right-[3px] h-1.5 w-1.5 bg-white border border-[#3b82f6]" />

                  {/* Solid blue Figma dimension pill */}
                  <span
                    className={`absolute left-1/2 -translate-x-1/2 rounded bg-[#2563eb] px-1.5 py-[1px] font-mono text-[9px] font-semibold text-white whitespace-nowrap shadow ${
                      wf.isContainer ? "-bottom-5" : "-bottom-4 opacity-90"
                    }`}
                  >
                    {wf.dimLabel}
                  </span>
                </motion.div>
              ))}

              {/* 14-Cursor Multiplayer Swarm actively building the section */}
              {cursors.map((cursor) => (
                <motion.div
                  key={`${currentStop.id}-${cursor.id}`}
                  initial={{ x: cursor.sx, y: cursor.sy, opacity: 0 }}
                  animate={{
                    x: stage === "assembling" ? cursor.tx + 24 : cursor.tx,
                    y: stage === "assembling" ? cursor.ty - 16 : cursor.ty,
                    opacity: 1,
                  }}
                  transition={{
                    duration: fastMode ? 0.4 : 0.65,
                    delay: cursor.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="pointer-events-none fixed left-0 top-0"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 18 18"
                    fill="none"
                    className="drop-shadow-[0_2px_6px_rgba(0,0,0,0.7)]"
                  >
                    <path
                      d="M2 1.5L15.5 7.5L9.2 9.6L7.2 15.8L2 1.5Z"
                      fill={cursor.color}
                      stroke="#030303"
                      strokeWidth="1.2"
                    />
                  </svg>
                  {cursor.label && (
                    <span
                      className="ml-2.5 -mt-1 inline-block rounded-full px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#030303] whitespace-nowrap shadow"
                      style={{ backgroundColor: cursor.color }}
                    >
                      {cursor.label}
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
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
              <Compass size={14} className="text-blue-400 shrink-0" />
              <div className="flex items-center gap-1.5 font-mono text-xs whitespace-nowrap">
                <span className="text-white font-semibold">
                  {sectionIndex + 1}/{TOUR_STOPS.length}
                </span>
                <span className="text-white/40">·</span>
                <span className="text-white/90">{currentStop.label}</span>
                <span className="hidden md:inline text-white/45 text-[11px]">
                  {stage === "wireframe"
                    ? "· drawing wireframes"
                    : stage === "assembling"
                    ? "· assembling UI"
                    : stage === "built"
                    ? "· built"
                    : `— ${currentStop.subtitle}`}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setFastMode((prev) => !prev)}
                className={`rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                  fastMode
                    ? "border-blue-400/50 bg-blue-500/20 text-blue-200"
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

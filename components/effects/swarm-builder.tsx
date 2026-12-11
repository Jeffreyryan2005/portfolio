"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import { ACCENT_THEMES, type AccentTheme } from "@/lib/theme";

interface SwarmBuilderProps {
  active: boolean;
  onComplete: () => void;
  onPreviewTheme?: (theme: AccentTheme) => void;
  finalTheme?: AccentTheme;
}

interface AgentCursor {
  id: string;
  label: string;
  color: string;
  xFrames: string[];
  yFrames: string[];
  delay: number;
}

const AGENT_CURSORS: AgentCursor[] = [
  {
    id: "c1",
    label: "layout-bot",
    color: "#06b6d4",
    xFrames: ["12vw", "24vw", "48vw", "30vw"],
    yFrames: ["18vh", "12vh", "8vh", "22vh"],
    delay: 0,
  },
  {
    id: "c2",
    label: "type-smith",
    color: "#8b5cf6",
    xFrames: ["84vw", "28vw", "18vw", "42vw"],
    yFrames: ["22vh", "44vh", "38vh", "46vh"],
    delay: 0.06,
  },
  {
    id: "c3",
    label: "token-picker",
    color: "#f59e0b",
    xFrames: ["72vw", "50vw", "48vw", "50vw"],
    yFrames: ["78vh", "22vh", "22vh", "22vh"],
    delay: 0.1,
  },
  {
    id: "c4",
    label: "frame-crop",
    color: "#ec4899",
    xFrames: ["90vw", "72vw", "76vw", "68vw"],
    yFrames: ["14vh", "48vh", "42vh", "52vh"],
    delay: 0.08,
  },
  {
    id: "c5",
    label: "grid-snap",
    color: "#10b981",
    xFrames: ["8vw", "16vw", "26vw", "18vw"],
    yFrames: ["82vh", "62vh", "56vh", "68vh"],
    delay: 0.16,
  },
  {
    id: "c6",
    label: "framer-engine",
    color: "#38bdf8",
    xFrames: ["56vw", "36vw", "22vw", "34vw"],
    yFrames: ["88vh", "70vh", "74vh", "72vh"],
    delay: 0.1,
  },
  {
    id: "c7",
    label: "api-architect",
    color: "#a855f7",
    xFrames: ["45vw", "66vw", "74vw", "58vw"],
    yFrames: ["10vh", "22vh", "58vh", "40vh"],
    delay: 0.14,
  },
  {
    id: "c8",
    label: "qa-runner",
    color: "#22d3ee",
    xFrames: ["20vw", "48vw", "60vw", "46vw"],
    yFrames: ["85vh", "54vh", "46vh", "60vh"],
    delay: 0.2,
  },
  {
    id: "c9",
    label: "shader-fx",
    color: "#f43f5e",
    xFrames: ["78vw", "62vw", "40vw", "62vw"],
    yFrames: ["84vh", "64vh", "30vh", "66vh"],
    delay: 0.18,
  },
  {
    id: "c10",
    label: "a11y-check",
    color: "#34d399",
    xFrames: ["6vw", "32vw", "54vw", "24vw"],
    yFrames: ["42vh", "32vh", "18vh", "54vh"],
    delay: 0.22,
  },
];

interface WireframeBox {
  id: string;
  tag: string;
  className: string;
  color: string;
  delay: number;
}

const WIREFRAMES: WireframeBox[] = [
  {
    id: "wf-nav",
    tag: "<Navbar /> · 1360×64",
    className: "top-8 left-4 right-4 md:left-10 md:right-10 h-14",
    color: "border-cyan-400/50 text-cyan-300",
    delay: 0.12,
  },
  {
    id: "wf-hero-text",
    tag: "<Hero.Headline /> · Space Grotesk",
    className: "top-[24%] left-6 right-6 lg:left-[8%] lg:right-[48%] h-[42%]",
    color: "border-violet-400/50 text-violet-300",
    delay: 0.3,
  },
  {
    id: "wf-hero-portrait",
    tag: "<Portrait.Frame /> · 300×344",
    className: "top-[18%] right-10 hidden lg:block w-[300px] h-[344px] rounded-2xl",
    color: "border-pink-400/50 text-pink-300",
    delay: 0.45,
  },
  {
    id: "wf-cta",
    tag: "<MagneticCTA /> · interactive",
    className: "bottom-[14%] left-6 lg:left-[8%] w-64 h-14",
    color: "border-emerald-400/50 text-emerald-300",
    delay: 0.6,
  },
];

const SWARM_COLORS = ["#06b6d4", "#8b5cf6", "#38bdf8", "#ec4899", "#10b981", "#f59e0b"];

interface SwarmParticle {
  x: number;
  y: number;
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  color: string;
}

function SwarmFinaleCanvas({ phase }: { phase: "wireframe" | "tokens" | "finale" }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (phase !== "finale") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const offscreen = document.createElement("canvas");
    offscreen.width = width;
    offscreen.height = height;
    const octx = offscreen.getContext("2d");
    if (!octx) return;

    const fontSize = width < 640 ? 44 : width < 1024 ? 72 : 96;
    octx.fillStyle = "#ffffff";
    octx.font = `700 ${fontSize}px system-ui, -apple-system, sans-serif`;
    octx.textAlign = "center";
    octx.textBaseline = "middle";
    octx.fillText("JR. READY", width / 2, height / 2);

    const imgData = octx.getImageData(0, 0, width, height).data;
    const step = width < 640 ? 9 : 11;
    const targets: { x: number; y: number }[] = [];

    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        const alpha = imgData[(y * width + x) * 4 + 3];
        if (alpha > 128) {
          targets.push({ x, y });
        }
      }
    }

    const maxParticles = 190;
    const stride = Math.max(1, Math.floor(targets.length / maxParticles));
    const particles: SwarmParticle[] = [];

    for (let i = 0; i < targets.length; i += stride) {
      const target = targets[i];
      const angleSeed = (i * 137.508) % 360;
      const rad = (angleSeed * Math.PI) / 180;
      const radius = Math.max(width, height) * 0.65;
      const sx = width / 2 + Math.cos(rad) * radius;
      const sy = height / 2 + Math.sin(rad) * radius;

      particles.push({
        x: sx,
        y: sy,
        sx,
        sy,
        tx: target.x,
        ty: target.y,
        color: SWARM_COLORS[i % SWARM_COLORS.length],
      });
    }

    const startTime = performance.now();
    let rafId = 0;

    const render = (now: number) => {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, width, height);

      const gatherT = Math.min(1, elapsed / 480);
      const easedGather = 1 - Math.pow(1 - gatherT, 3);
      const disperseT = elapsed > 820 ? Math.min(1, (elapsed - 820) / 320) : 0;
      const alpha = 1 - disperseT;

      ctx.globalAlpha = alpha;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const cx = p.sx + (p.tx - p.sx) * easedGather;
        const cy = p.sy + (p.ty - p.sy) * easedGather;
        const dx = cx + (p.tx - width / 2) * disperseT * 1.6;
        const dy = cy + (p.ty - height / 2) * disperseT * 1.6;

        ctx.save();
        ctx.translate(dx, dy);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, 11);
        ctx.lineTo(3.2, 8.2);
        ctx.lineTo(6.5, 11.5);
        ctx.lineTo(8.5, 9.8);
        ctx.lineTo(5.2, 6.6);
        ctx.lineTo(9, 6);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      if (elapsed < 1180) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [phase]);

  if (phase !== "finale") return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[95] h-full w-full"
      aria-hidden="true"
    />
  );
}

export function SwarmBuilder({
  active,
  onComplete,
  onPreviewTheme,
  finalTheme = ACCENT_THEMES[0],
}: SwarmBuilderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<"wireframe" | "tokens" | "finale">("wireframe");
  const [progress, setProgress] = useState(14);
  const [activeSwatchIdx, setActiveSwatchIdx] = useState(0);

  useEffect(() => {
    if (!active) return;

    if (prefersReducedMotion) {
      onPreviewTheme?.(finalTheme);
      onComplete();
      return;
    }

    const t0 = setTimeout(() => {
      setPhase("wireframe");
      setProgress(14);
      setActiveSwatchIdx(0);
    }, 0);

    // Phase 2: Color picker demonstration cycling Violet -> Emerald -> Amber -> finalTheme
    const t1 = setTimeout(() => {
      setPhase("tokens");
      setProgress(52);
      setActiveSwatchIdx(1);
      onPreviewTheme?.(ACCENT_THEMES[1]);
    }, 900);

    const tSwatch2 = setTimeout(() => {
      setProgress(68);
      setActiveSwatchIdx(2);
      onPreviewTheme?.(ACCENT_THEMES[2]);
    }, 1300);

    const tSwatch3 = setTimeout(() => {
      setProgress(82);
      setActiveSwatchIdx(3);
      onPreviewTheme?.(ACCENT_THEMES[3]);
    }, 1700);

    const tSwatchFinal = setTimeout(() => {
      const targetIndex = ACCENT_THEMES.findIndex((t) => t.id === finalTheme.id);
      setActiveSwatchIdx(targetIndex >= 0 ? targetIndex : 0);
      setProgress(92);
      onPreviewTheme?.(finalTheme);
    }, 2100);

    // Phase 3: Finale swarm burst
    const t2 = setTimeout(() => {
      setPhase("finale");
      setProgress(100);
    }, 2450);

    const t3 = setTimeout(() => {
      onComplete();
    }, 3650);

    return () => {
      clearTimeout(t0);
      clearTimeout(t1);
      clearTimeout(tSwatch2);
      clearTimeout(tSwatch3);
      clearTimeout(tSwatchFinal);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [active, prefersReducedMotion, onComplete, onPreviewTheme, finalTheme]);

  const handleSkip = () => {
    onPreviewTheme?.(finalTheme);
    onComplete();
  };

  return (
    <AnimatePresence>
      {active && !prefersReducedMotion && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className={`fixed inset-0 z-[90] overflow-hidden transition-colors duration-300 ${
            phase === "tokens"
              ? "bg-[#030303]/60 backdrop-blur-[1.5px]"
              : "bg-[#030303]/78 backdrop-blur-[2.5px]"
          }`}
          aria-live="polite"
          aria-label="Portfolio swarm build animation"
        >
          {/* Blueprint grid */}
          <div
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(6,182,212,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,182,212,0.06)_1px,transparent_1px)] bg-[size:48px_48px]"
            aria-hidden="true"
          />

          {/* Wireframe Blueprint Frames */}
          {WIREFRAMES.map((wf) => (
            <motion.div
              key={wf.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{
                opacity: phase === "finale" ? 0 : phase === "tokens" ? 0.55 : 1,
                scale: 1,
              }}
              transition={{ duration: 0.38, delay: wf.delay, ease: [0.16, 1, 0.3, 1] }}
              className={`pointer-events-none absolute border border-dashed ${wf.color} ${wf.className}`}
            >
              <span className="absolute -left-1 -top-1 h-2 w-2 border border-current bg-[#030303]" />
              <span className="absolute -right-1 -top-1 h-2 w-2 border border-current bg-[#030303]" />
              <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-current bg-[#030303]" />
              <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-current bg-[#030303]" />

              <span className="absolute -top-6 left-0 rounded bg-[#0a0a12]/90 px-2 py-0.5 font-mono text-[10px] tracking-wider border border-current/30">
                {wf.tag}
              </span>
            </motion.div>
          ))}

          {/* Floating Interactive Brand Color Picker (Phase 2) */}
          <AnimatePresence>
            {phase === "tokens" && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
                className="pointer-events-none fixed left-1/2 top-24 z-[96] -translate-x-1/2 rounded-2xl border border-white/20 bg-[#0a0c14]/95 px-4 py-3 shadow-2xl backdrop-blur-xl"
              >
                <div className="mb-2.5 flex items-center justify-between gap-4 font-mono text-[11px] text-white/75">
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles size={12} style={{ color: ACCENT_THEMES[activeSwatchIdx].primary }} />
                    <span>Picking accent token · {ACCENT_THEMES[activeSwatchIdx].name}</span>
                  </span>
                  <span className="text-white/45">{ACCENT_THEMES[activeSwatchIdx].primary}</span>
                </div>
                <div className="relative flex items-center gap-2.5">
                  {ACCENT_THEMES.map((theme, idx) => {
                    const isSelected = idx === activeSwatchIdx;
                    return (
                      <div
                        key={theme.id}
                        className={`relative flex items-center gap-1.5 rounded-full border px-3 py-1.5 transition-all duration-200 ${
                          isSelected
                            ? "border-white/60 bg-white/15 scale-105 shadow-lg"
                            : "border-white/10 bg-white/5 opacity-70"
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-white/30"
                          style={{ backgroundColor: theme.primary }}
                        />
                        <span className="font-mono text-[10px] text-white/90">{theme.name}</span>
                        {isSelected && (
                          <motion.span
                            layoutId="swarmColorCursor"
                            transition={{ type: "spring", stiffness: 360, damping: 24 }}
                            className="absolute -bottom-5 left-1/2 -translate-x-1/2 flex items-center"
                          >
                            <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                              <path
                                d="M2 1.5L15.5 7.5L9.2 9.6L7.2 15.8L2 1.5Z"
                                fill="#f59e0b"
                                stroke="#030303"
                                strokeWidth="1.2"
                              />
                            </svg>
                            <span className="ml-1 rounded-full bg-[#f59e0b] px-1.5 py-0.5 font-mono text-[9px] font-bold text-black">
                              color
                            </span>
                          </motion.span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Multiplayer Named Cursors */}
          {phase !== "finale" &&
            AGENT_CURSORS.map((cursor) => (
              <motion.div
                key={cursor.id}
                initial={{ x: cursor.xFrames[0], y: cursor.yFrames[0], opacity: 0 }}
                animate={{
                  x: cursor.xFrames,
                  y: cursor.yFrames,
                  opacity: phase === "tokens" && cursor.id === "c3" ? 0 : [0, 1, 1, 0.85],
                }}
                transition={{
                  duration: 2.2,
                  delay: cursor.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="pointer-events-none fixed left-0 top-0 z-[94]"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]"
                >
                  <path
                    d="M2 1.5L15.5 7.5L9.2 9.6L7.2 15.8L2 1.5Z"
                    fill={cursor.color}
                    stroke="#030303"
                    strokeWidth="1.2"
                  />
                </svg>
                <span
                  className="ml-3 -mt-1 inline-block rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold text-[#030303] shadow-md"
                  style={{ backgroundColor: cursor.color }}
                >
                  {cursor.label}
                </span>
              </motion.div>
            ))}

          {/* Finale 190-cursor constellation */}
          <SwarmFinaleCanvas phase={phase} />

          {/* Bottom HUD */}
          <div className="fixed bottom-6 left-1/2 z-[98] flex -translate-x-1/2 items-center gap-4 rounded-full border border-white/15 bg-[#09090f]/95 px-4 py-2 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center gap-2.5">
              <span
                className="h-2 w-2 rounded-full animate-pulse"
                style={{ backgroundColor: ACCENT_THEMES[activeSwatchIdx].primary }}
              />
              <span className="font-mono text-xs text-white/85 whitespace-nowrap">
                {phase === "wireframe" && "Swarm drawing wireframes..."}
                {phase === "tokens" && `Testing ${ACCENT_THEMES[activeSwatchIdx].name} accent...`}
                {phase === "finale" && "Build complete — JR. ready"}
              </span>
              <span
                className="font-mono text-xs font-bold tabular-nums"
                style={{ color: ACCENT_THEMES[activeSwatchIdx].primary }}
              >
                {progress}%
              </span>
            </div>

            <button
              type="button"
              onClick={handleSkip}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <span>Skip</span>
              <X size={12} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

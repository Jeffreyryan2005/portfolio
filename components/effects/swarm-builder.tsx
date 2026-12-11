"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import { ACCENT_THEMES, type AccentTheme } from "@/lib/theme";

interface SwarmBuilderProps {
  active: boolean;
  onComplete: () => void;
  onPreviewTheme?: (theme: AccentTheme) => void;
  finalTheme?: AccentTheme;
}

interface TargetConfig {
  id: string;
  tag: string;
  padX: number;
  padY: number;
  color: string;
  rounded: string;
  delay: number;
}

const TARGET_CONFIGS: TargetConfig[] = [
  {
    id: "navbar",
    tag: "<Navbar />",
    padX: 12,
    padY: 8,
    color: "border-cyan-400/55 text-cyan-300",
    rounded: "rounded-xl",
    delay: 0.08,
  },
  {
    id: "hero-headline",
    tag: "<Hero.Headline />",
    padX: 14,
    padY: 10,
    color: "border-violet-400/55 text-violet-300",
    rounded: "rounded-xl",
    delay: 0.22,
  },
  {
    id: "hero-badges",
    tag: "<StackBadges />",
    padX: 10,
    padY: 6,
    color: "border-sky-400/55 text-sky-300",
    rounded: "rounded-full",
    delay: 0.34,
  },
  {
    id: "hero-portrait",
    tag: "<Portrait.Frame />",
    padX: 0,
    padY: 0,
    color: "border-pink-400/55 text-pink-300",
    rounded: "rounded-2xl",
    delay: 0.42,
  },
  {
    id: "hero-cta",
    tag: "<MagneticCTA />",
    padX: 10,
    padY: 8,
    color: "border-emerald-400/55 text-emerald-300",
    rounded: "rounded-2xl",
    delay: 0.54,
  },
];

interface MeasuredBox {
  id: string;
  tag: string;
  left: number;
  top: number;
  width: number;
  height: number;
  rawWidth: number;
  rawHeight: number;
  color: string;
  rounded: string;
  delay: number;
  labelInside?: boolean;
}

interface DynamicCursor {
  id: string;
  label: string;
  color: string;
  xFrames: number[];
  yFrames: number[];
  delay: number;
}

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
  const [boxes, setBoxes] = useState<MeasuredBox[]>([]);
  const [cursors, setCursors] = useState<DynamicCursor[]>([]);

  const measureLayout = useCallback(() => {
    if (typeof window === "undefined") return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const measured: MeasuredBox[] = [];

    for (const cfg of TARGET_CONFIGS) {
      const el = document.querySelector(`[data-swarm-id="${cfg.id}"]`) as HTMLElement | null;
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) continue;

      const left = Math.max(8, rect.left - cfg.padX);
      const top = Math.max(6, rect.top - cfg.padY);
      const width = Math.min(vw - left - 8, rect.width + cfg.padX * 2);
      const height = rect.height + cfg.padY * 2;

      measured.push({
        id: cfg.id,
        tag: `${cfg.tag} · ${Math.round(rect.width)}×${Math.round(rect.height)}`,
        left,
        top,
        width,
        height,
        rawWidth: Math.round(rect.width),
        rawHeight: Math.round(rect.height),
        color: cfg.color,
        rounded: cfg.rounded,
        delay: cfg.delay,
        labelInside: top < 28,
      });
    }

    setBoxes(measured);

    // Derive exact cursor waypoints targeting measured DOM boxes
    const byId = Object.fromEntries(measured.map((b) => [b.id, b]));
    const nav = byId["navbar"];
    const headline = byId["hero-headline"];
    const badges = byId["hero-badges"];
    const portrait = byId["hero-portrait"];
    const cta = byId["hero-cta"];

    const dynamicCursors: DynamicCursor[] = [
      {
        id: "c1",
        label: "layout-bot",
        color: "#06b6d4",
        xFrames: [
          vw * 0.14,
          nav ? nav.left + nav.width * 0.28 : vw * 0.25,
          nav ? nav.left + nav.width * 0.55 : vw * 0.5,
          nav ? nav.left + nav.width * 0.35 : vw * 0.32,
        ],
        yFrames: [
          vh * 0.18,
          nav ? nav.top + nav.height + 4 : vh * 0.12,
          nav ? nav.top + nav.height * 0.5 : vh * 0.08,
          nav ? nav.top + nav.height + 6 : vh * 0.14,
        ],
        delay: 0,
      },
      {
        id: "c2",
        label: "type-smith",
        color: "#8b5cf6",
        xFrames: [
          vw * 0.82,
          headline ? headline.left + headline.width * 0.65 : vw * 0.35,
          headline ? headline.left + headline.width * 0.25 : vw * 0.2,
          headline ? headline.left + headline.width * 0.52 : vw * 0.38,
        ],
        yFrames: [
          vh * 0.24,
          headline ? headline.top + headline.height * 0.35 : vh * 0.4,
          headline ? headline.top + headline.height * 0.72 : vh * 0.48,
          headline ? headline.top + headline.height * 0.52 : vh * 0.44,
        ],
        delay: 0.06,
      },
      {
        id: "c3",
        label: "frame-crop",
        color: "#ec4899",
        xFrames: [
          vw * 0.9,
          portrait ? portrait.left + portrait.width * 0.12 : vw * 0.72,
          portrait ? portrait.left + portrait.width * 0.86 : vw * 0.78,
          portrait ? portrait.left + portrait.width * 0.2 : vw * 0.7,
        ],
        yFrames: [
          vh * 0.14,
          portrait ? portrait.top + portrait.height * 0.2 : vh * 0.4,
          portrait ? portrait.top + portrait.height * 0.78 : vh * 0.55,
          portrait ? portrait.top + portrait.height * 0.68 : vh * 0.5,
        ],
        delay: 0.08,
      },
      {
        id: "c4",
        label: "grid-snap",
        color: "#10b981",
        xFrames: [
          vw * 0.1,
          badges ? badges.left + badges.width * 0.3 : vw * 0.2,
          badges ? badges.left + badges.width * 0.8 : vw * 0.32,
          badges ? badges.left + badges.width * 0.5 : vw * 0.26,
        ],
        yFrames: [
          vh * 0.8,
          badges ? badges.top + badges.height * 0.5 : vh * 0.6,
          badges ? badges.top + badges.height * 0.5 : vh * 0.6,
          badges ? badges.top + badges.height + 6 : vh * 0.63,
        ],
        delay: 0.14,
      },
      {
        id: "c5",
        label: "framer-engine",
        color: "#38bdf8",
        xFrames: [
          vw * 0.58,
          cta ? cta.left + cta.width * 0.2 : vw * 0.2,
          cta ? cta.left + cta.width * 0.75 : vw * 0.36,
          cta ? cta.left + cta.width * 0.45 : vw * 0.28,
        ],
        yFrames: [
          vh * 0.88,
          cta ? cta.top + cta.height * 0.4 : vh * 0.72,
          cta ? cta.top + cta.height * 0.6 : vh * 0.74,
          cta ? cta.top + cta.height + 6 : vh * 0.76,
        ],
        delay: 0.1,
      },
      {
        id: "c6",
        label: "a11y-check",
        color: "#34d399",
        xFrames: [
          vw * 0.08,
          headline ? headline.left + headline.width * 0.85 : vw * 0.44,
          portrait ? portrait.left + portrait.width * 0.5 : vw * 0.68,
          headline ? headline.left + headline.width * 0.4 : vw * 0.3,
        ],
        yFrames: [
          vh * 0.46,
          headline ? headline.top + 12 : vh * 0.32,
          portrait ? portrait.top + 14 : vh * 0.3,
          vh * 0.56,
        ],
        delay: 0.18,
      },
      {
        id: "c7",
        label: "qa-runner",
        color: "#22d3ee",
        xFrames: [
          vw * 0.22,
          cta ? cta.left + cta.width * 0.9 : vw * 0.45,
          vw * 0.56,
          vw * 0.48,
        ],
        yFrames: [
          vh * 0.84,
          cta ? cta.top + cta.height * 0.5 : vh * 0.7,
          vh * 0.46,
          vh * 0.58,
        ],
        delay: 0.2,
      },
      {
        id: "c8",
        label: "shader-fx",
        color: "#f43f5e",
        xFrames: [
          vw * 0.76,
          portrait ? portrait.left - 24 : vw * 0.62,
          vw * 0.44,
          vw * 0.6,
        ],
        yFrames: [
          vh * 0.84,
          portrait ? portrait.top + portrait.height * 0.85 : vh * 0.65,
          vh * 0.34,
          vh * 0.64,
        ],
        delay: 0.16,
      },
    ];

    setCursors(dynamicCursors);
  }, []);

  useEffect(() => {
    if (!active) return;

    if (prefersReducedMotion) {
      onPreviewTheme?.(finalTheme);
      onComplete();
      return;
    }

    // Measure immediately and once after initial layout/fonts settle
    const raf = requestAnimationFrame(measureLayout);
    const remeasureTimer = setTimeout(measureLayout, 180);
    window.addEventListener("resize", measureLayout);

    const t0 = setTimeout(() => {
      setPhase("wireframe");
      setProgress(14);
      setActiveSwatchIdx(0);
    }, 0);

    const t1 = setTimeout(() => {
      setPhase("tokens");
      setProgress(52);
      setActiveSwatchIdx(1);
      onPreviewTheme?.(ACCENT_THEMES[1]);
    }, 950);

    const tSwatch2 = setTimeout(() => {
      setProgress(68);
      setActiveSwatchIdx(2);
      onPreviewTheme?.(ACCENT_THEMES[2]);
    }, 1350);

    const tSwatch3 = setTimeout(() => {
      setProgress(82);
      setActiveSwatchIdx(3);
      onPreviewTheme?.(ACCENT_THEMES[3]);
    }, 1750);

    const tSwatchFinal = setTimeout(() => {
      const targetIndex = ACCENT_THEMES.findIndex((t) => t.id === finalTheme.id);
      setActiveSwatchIdx(targetIndex >= 0 ? targetIndex : 0);
      setProgress(92);
      onPreviewTheme?.(finalTheme);
    }, 2150);

    const t2 = setTimeout(() => {
      setPhase("finale");
      setProgress(100);
    }, 2500);

    const t3 = setTimeout(() => {
      onComplete();
    }, 3680);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(remeasureTimer);
      window.removeEventListener("resize", measureLayout);
      clearTimeout(t0);
      clearTimeout(t1);
      clearTimeout(tSwatch2);
      clearTimeout(tSwatch3);
      clearTimeout(tSwatchFinal);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [active, prefersReducedMotion, onComplete, onPreviewTheme, finalTheme, measureLayout]);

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
              : "bg-[#030303]/76 backdrop-blur-[2px]"
          }`}
          aria-live="polite"
          aria-label="Portfolio swarm build animation"
        >
          {/* Blueprint grid */}
          <div
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(6,182,212,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,182,212,0.06)_1px,transparent_1px)] bg-[size:48px_48px]"
            aria-hidden="true"
          />

          {/* Pixel-accurate DOM-measured Wireframe Boxes */}
          {boxes.map((box) => (
            <motion.div
              key={box.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{
                opacity: phase === "finale" ? 0 : phase === "tokens" ? 0.55 : 1,
                scale: 1,
              }}
              transition={{ duration: 0.35, delay: box.delay, ease: [0.16, 1, 0.3, 1] }}
              style={{
                left: box.left,
                top: box.top,
                width: box.width,
                height: box.height,
              }}
              className={`pointer-events-none fixed border border-dashed ${box.rounded} ${box.color}`}
            >
              <span className="absolute -left-1 -top-1 h-2 w-2 border border-current bg-[#030303]" />
              <span className="absolute -right-1 -top-1 h-2 w-2 border border-current bg-[#030303]" />
              <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-current bg-[#030303]" />
              <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-current bg-[#030303]" />

              <span
                className={`absolute left-0 rounded bg-[#0a0a12]/95 px-2 py-0.5 font-mono text-[10px] tracking-wider border border-current/30 whitespace-nowrap ${
                  box.labelInside ? "top-1.5 left-2" : "-top-6"
                }`}
              >
                {box.tag}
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

          {/* Dynamically-targeted Multiplayer Cursors */}
          {phase !== "finale" &&
            cursors.map((cursor) => (
              <motion.div
                key={cursor.id}
                initial={{ x: cursor.xFrames[0], y: cursor.yFrames[0], opacity: 0 }}
                animate={{
                  x: cursor.xFrames,
                  y: cursor.yFrames,
                  opacity: [0, 1, 1, 0.88],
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
                  className="ml-3 -mt-1 inline-block rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold text-[#030303] shadow-md whitespace-nowrap"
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
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer"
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

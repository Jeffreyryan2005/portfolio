"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface CursorNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  color: string;
  angle: number;
}

const CURSOR_PALETTE = [
  "#22d3ee",
  "#8b5cf6",
  "#34d399",
  "#fbbf24",
  "#f472b6",
  "#38bdf8",
];

function drawCursorShape(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  color: string,
  size: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, size);
  ctx.lineTo(size * 0.28, size * 0.74);
  ctx.lineTo(size * 0.56, size * 1.05);
  ctx.lineTo(size * 0.74, size * 0.88);
  ctx.lineTo(size * 0.46, size * 0.58);
  ctx.lineTo(size * 0.82, size * 0.52);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function FooterSwarm() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let nodes: CursorNode[] = [];
    let width = 0;
    let height = 0;
    let isVisible = false;
    let rafId = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const buildTargets = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(300, Math.floor(rect.width));
      height = Math.max(150, Math.floor(rect.height));

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Sample crisp text positions offscreen
      const offscreen = document.createElement("canvas");
      offscreen.width = width;
      offscreen.height = height;
      const octx = offscreen.getContext("2d");
      if (!octx) return;

      const fontSize = width < 480 ? 64 : width < 768 ? 96 : 132;
      octx.fillStyle = "#ffffff";
      octx.font = `800 ${fontSize}px "Space Grotesk", system-ui, -apple-system, sans-serif`;
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.fillText("JR.DEV", width / 2, height / 2);

      const pixels = octx.getImageData(0, 0, width, height).data;
      const step = width < 480 ? 8 : width < 768 ? 10 : 11;
      const targets: { x: number; y: number }[] = [];

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          if (pixels[(y * width + x) * 4 + 3] > 120) {
            targets.push({ x, y });
          }
        }
      }

      const maxNodes = width < 480 ? 210 : 320;
      const stride = Math.max(1, Math.floor(targets.length / maxNodes));
      const nextNodes: CursorNode[] = [];

      for (let i = 0; i < targets.length; i += stride) {
        const t = targets[i];
        const prev = nodes[nextNodes.length];
        nextNodes.push({
          x: prev ? prev.x : t.x,
          y: prev ? prev.y : t.y,
          vx: 0,
          vy: 0,
          tx: t.x,
          ty: t.y,
          color: CURSOR_PALETTE[i % CURSOR_PALETTE.length],
          angle: ((i % 7) - 3) * 0.08,
        });
      }

      nodes = nextNodes;
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      const size = width < 480 ? 7.5 : 9.5;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        drawCursorShape(ctx, n.tx, n.ty, n.angle, n.color, size);
      }
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      const repelRadius = width < 480 ? 75 : 105;
      const size = width < 480 ? 7.5 : 9.5;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        if (pointer.active) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < repelRadius && dist > 0.1) {
            const force = ((repelRadius - dist) / repelRadius) * 2.4;
            n.vx += (dx / dist) * force;
            n.vy += (dy / dist) * force;
          }
        }

        // Spring back toward home coordinate
        n.vx += (n.tx - n.x) * 0.08;
        n.vy += (n.ty - n.y) * 0.08;

        // Damping
        n.vx *= 0.84;
        n.vy *= 0.84;

        n.x += n.vx;
        n.y += n.vy;

        const speed = Math.hypot(n.vx, n.vy);
        const tilt = speed > 0.4 ? Math.atan2(n.vy, n.vx) + Math.PI * 0.65 : n.angle;
        drawCursorShape(ctx, n.x, n.y, tilt, n.color, size);
      }

      if (isVisible && !prefersReducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };

    buildTargets();
    if (prefersReducedMotion) {
      drawStatic();
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          if (prefersReducedMotion) {
            drawStatic();
          } else {
            cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(tick);
          }
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const handleResize = () => {
      buildTargets();
      if (prefersReducedMotion) drawStatic();
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("resize", handleResize);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [prefersReducedMotion]);

  return (
    <div className="w-full max-w-3xl mx-auto mb-8 flex flex-col items-center">
      <div
        ref={containerRef}
        className="relative w-full h-[145px] sm:h-[180px] md:h-[210px] select-none"
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full touch-pan-y cursor-crosshair"
          aria-label="Interactive cursor constellation spelling JR.DEV"
        />
      </div>
      <p className="mt-1 font-mono text-[11px] tracking-wider text-white/35">
        {prefersReducedMotion
          ? "Assembled by cursor swarm · JR.DEV"
          : "Move cursor over JR.DEV to scatter & rebuild"}
      </p>
    </div>
  );
}

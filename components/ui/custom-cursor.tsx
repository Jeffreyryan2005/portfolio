"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const cursorX = useSpring(-100, { stiffness: 150, damping: 20, mass: 1 });
  const cursorY = useSpring(-100, { stiffness: 150, damping: 20, mass: 1 });

  const dotX = useSpring(-100, { stiffness: 1000, damping: 40, mass: 0.1 });
  const dotY = useSpring(-100, { stiffness: 1000, damping: 40, mass: 0.1 });

  useEffect(() => {
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    if (isCoarse || prefersReducedMotion) {
      return;
    }

    const enableTimer = setTimeout(() => setEnabled(true), 0);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      dotX.set(e.clientX);
      dotY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName.toLowerCase() === "a" ||
          target.tagName.toLowerCase() === "button" ||
          target.closest("a") ||
          target.closest("button"))
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      clearTimeout(enableTimer);
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY, dotX, dotY, prefersReducedMotion]);

  if (!enabled || prefersReducedMotion) return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[100] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/70 mix-blend-difference"
        style={{ x: dotX, y: dotY }}
      />
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[99] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5 bg-white/[0.01]"
        style={{ x: cursorX, y: cursorY }}
        animate={{
          scale: isHovering ? 1.25 : 1,
          borderColor: isHovering ? "rgba(6,182,212,0.35)" : "rgba(255,255,255,0.08)",
          backgroundColor: isHovering ? "rgba(6,182,212,0.06)" : "rgba(255,255,255,0.01)",
        }}
        transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] }}
      />
    </>
  );
}

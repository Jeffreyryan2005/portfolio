"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  "aria-label"?: string;
}

export function MagneticButton({
  children,
  className,
  onClick,
  href,
  "aria-label": ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) * 0.3;
    const y = (e.clientY - top - height / 2) * 0.3;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => setPosition({ x: 0, y: 0 });

  const sharedClasses = cn(
    "group relative inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-medium text-sm",
    "bg-[#0a0a0f] text-white border border-white/10",
    "hover:border-white/25 hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.08)] transition-all duration-500",
    "before:absolute before:inset-0 before:rounded-full before:bg-gradient-to-r before:from-cyan-500/15 before:to-fuchsia-500/15 before:opacity-0 before:transition-opacity before:duration-500 hover:before:opacity-100",
    "overflow-hidden",
    className
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 350, damping: 15, mass: 0.5 }}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          className={sharedClasses}
        >
          <span className="relative z-10">{children}</span>
        </a>
      ) : (
        <button
          type="button"
          onClick={onClick}
          aria-label={ariaLabel}
          className={sharedClasses}
        >
          <span className="relative z-10">{children}</span>
        </button>
      )}
    </motion.div>
  );
}

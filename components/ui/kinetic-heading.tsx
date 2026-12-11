"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface KineticHeadingProps {
  children: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

export function KineticHeading({
  children,
  className,
  as: Component = "h2",
}: KineticHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <Component className={className}>{children}</Component>;
  }

  const words = children.split(" ");

  const container = {
    hidden: { opacity: 0.2 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.025, delayChildren: 0.05 },
    },
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        type: "spring" as const,
        damping: 16,
        stiffness: 140,
      },
    },
    hidden: {
      opacity: 0,
      y: 14,
      filter: "blur(4px)",
    },
  };

  return (
    <Component ref={ref} className={cn("flex flex-wrap overflow-hidden", className)}>
      <motion.span
        variants={container}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="flex flex-wrap"
      >
        {words.map((word, index) => (
          <span key={index} className="mr-[0.25em] whitespace-nowrap overflow-hidden flex">
            {word.split("").map((character, charIndex) => (
              <motion.span variants={child} key={charIndex} className="inline-block">
                {character}
              </motion.span>
            ))}
          </span>
        ))}
      </motion.span>
    </Component>
  );
}

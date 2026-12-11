"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Monitor,
  Server,
  Cloud,
  Code2,
  Wrench,
  Database,
  Sparkles,
} from "lucide-react";
import { skillsData } from "@/lib/data";
import { KineticHeading } from "@/components/ui/kinetic-heading";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Monitor,
  Server,
  Cloud,
  Code2,
  Wrench,
  Database,
  Sparkles,
};

export function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: "some" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.25, 1, 0.5, 1] as [number, number, number, number] },
    },
  };

  return (
    <section
      id="skills"
      className="relative w-full overflow-hidden py-16 md:py-24 px-6 bg-[#0a0a0f] scroll-mt-24"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_0%,rgba(0,0,0,0)_70%)] pointer-events-none" />

      <div className="mx-auto max-w-[85rem] relative z-10" ref={containerRef}>
        <div
          data-tour-section="skills"
          data-tour-label="<Skills.Header />"
          className="mb-16 flex flex-col items-start text-left w-fit max-w-full"
        >
          <KineticHeading
            as="h2"
            className="text-4xl md:text-6xl font-bold text-white font-[family-name:var(--font-space-grotesk)] tracking-tighter mb-6"
          >
            Technical Arsenal.
          </KineticHeading>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.25, 1, 0.5, 1] }}
            className="text-lg text-white/55 max-w-[48ch] font-light leading-relaxed"
          >
            Frameworks, backend systems, databases, and applied ML tools I use to architect scalable software.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-stretch"
        >
          {skillsData.map((category) => {
            const Icon = iconMap[category.icon] || Code2;

            return (
              <motion.div
                key={category.category}
                data-tour-section="skills"
                data-tour-label={`<Skill.${category.category.split(" ")[0]} />`}
                variants={cardVariants}
                className="group relative flex flex-col justify-start rounded-[1.75rem] bg-[#050505] border border-white/10 p-7 transition-all duration-500 hover:border-cyan-400/25 hover:bg-[#08080e] hover:shadow-[0_20px_60px_-15px_rgba(6,182,212,0.08)]"
              >
                <div className="relative z-10 mb-6 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.04] border border-white/10 transition-transform duration-300 group-hover:scale-105 group-hover:bg-cyan-500/10 group-hover:border-cyan-400/30">
                    <Icon
                      size={22}
                      className="text-cyan-400/80 group-hover:text-cyan-300 transition-colors"
                    />
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-white">
                    {category.category}
                  </h3>
                </div>

                <div className="relative z-10 flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="cursor-default rounded-full bg-white/[0.05] border border-white/10 px-3.5 py-1.5 text-sm font-medium text-white/75 transition-colors duration-200 hover:bg-white/15 hover:border-cyan-400/35 hover:text-white"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

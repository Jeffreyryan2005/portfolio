"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { experienceData } from "@/lib/data";
import { KineticHeading } from "@/components/ui/kinetic-heading";

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="experience"
      className="relative w-full overflow-hidden py-24 px-6 bg-[#030303] scroll-mt-24"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Header */}
        <div
          data-tour-section="experience"
          data-tour-label="<Experience.Header />"
          className="mb-20 w-fit max-w-full"
        >
          <KineticHeading
            as="h2"
            className="text-4xl md:text-6xl font-bold text-white font-[family-name:var(--font-space-grotesk)] tracking-tighter mb-6"
          >
            Where I&apos;ve Worked.
          </KineticHeading>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.25, 1, 0.5, 1] }}
            viewport={{ once: true }}
            className="text-lg text-white/55 max-w-xl font-light leading-relaxed"
          >
            A timeline of engineering internships focused on enterprise integrations, analytics, and full-stack software delivery.
          </motion.p>
        </div>

        {/* Linear Timeline */}
        <div ref={containerRef} className="relative">
          <div className="absolute left-[11px] md:left-[19px] top-2 bottom-0 w-[1px] bg-gradient-to-b from-cyan-400/50 via-white/15 to-transparent" />

          <div className="space-y-16">
            {experienceData.map((exp, i) => (
              <motion.div
                key={exp.id}
                data-tour-section="experience"
                data-tour-label={`<Role.${exp.company.split(" ")[0]} />`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: [0.25, 1, 0.5, 1] }}
                viewport={{ once: true, margin: "-8%" }}
                className="relative flex flex-col md:flex-row gap-6 md:gap-0 group"
              >
                {/* Timeline dot */}
                <span
                  className="absolute left-[7px] md:left-[15px] top-2 w-2.5 h-2.5 rounded-full border-2 bg-[#030303] z-10 transition-colors"
                  style={{
                    borderColor: "var(--accent-primary)",
                    boxShadow: "0 0 14px rgb(var(--accent-rgb) / 0.45)",
                  }}
                />

                {/* Left Column */}
                <div className="pl-10 md:pl-16 md:w-[40%] shrink-0">
                  <div className="text-xs font-bold tracking-[0.15em] text-white/50 uppercase mb-2">
                    {exp.duration}
                  </div>
                  <div className="text-lg md:text-xl font-bold text-white mb-3">
                    {exp.company}
                  </div>
                  <div className="inline-flex items-center rounded-full border border-cyan-500/25 bg-cyan-500/[0.08] px-3 py-1 text-[10px] font-medium tracking-widest text-cyan-300 uppercase">
                    {exp.type}
                  </div>
                </div>

                {/* Right Column */}
                <div className="pl-10 md:pl-0 md:w-[60%] pt-1 md:pt-0">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 tracking-tight leading-snug">
                    {exp.role}
                  </h3>
                  <p className="text-base text-white/65 mb-6 leading-relaxed max-w-[55ch]">
                    {exp.description}
                  </p>
                  <ul className="space-y-3">
                    {exp.highlights.map((highlight, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-3.5 text-sm md:text-base text-white/55 leading-relaxed max-w-[55ch]"
                      >
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/50 transition-colors group-hover:bg-cyan-400" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import {
  Trophy,
  Award,
  FileText,
  BookOpen,
  Layers,
  GraduationCap,
  Sparkles,
  Shield,
  Cloud,
  Code2,
  Rocket,
} from "lucide-react";
import { certificationsData, achievementsData } from "@/lib/data";
import { KineticHeading } from "@/components/ui/kinetic-heading";

const certIconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  BookOpen,
  Layers,
  GraduationCap,
  Sparkles,
  Shield,
  Cloud,
  Code2,
  FileText,
};

const achieveIconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Trophy,
  Award,
  FileText,
  Rocket,
  Sparkles,
};

export function Certifications() {
  return (
    <section
      id="achievements"
      className="relative w-full overflow-hidden py-24 px-6 bg-[#030303] scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div
          data-tour-section="achievements"
          data-tour-label="<Recognition.Header />"
          className="mb-16 w-fit max-w-full"
        >
          <KineticHeading
            as="h2"
            className="text-4xl md:text-6xl font-bold text-white font-[family-name:var(--font-space-grotesk)] tracking-tighter mb-4"
          >
            Recognition.
          </KineticHeading>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.25, 1, 0.5, 1] }}
            viewport={{ once: true }}
            className="text-lg text-white/55 max-w-xl font-light"
          >
            Hackathon wins, leadership honors, and verified technical certifications.
          </motion.p>
        </div>

        {/* Achievements (2x2 balanced grid on desktop) */}
        <div className="mb-20">
          <motion.h3
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-8 text-xl font-semibold text-white flex items-center gap-3 tracking-tight"
          >
            <Trophy size={20} className="text-amber-400" />
            Awards &amp; Achievements
          </motion.h3>

          <div className="grid gap-6 sm:grid-cols-2">
            {achievementsData.map((achievement, i) => {
              const Icon = achieveIconMap[achievement.icon] || Trophy;
              return (
                <motion.div
                  key={achievement.id}
                  data-tour-section="achievements"
                  data-tour-label="<Award.Card />"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65, delay: i * 0.08, ease: [0.25, 1, 0.5, 1] }}
                  whileHover={{ y: -4 }}
                  className="group p-7 h-full rounded-[1.5rem] bg-[#07070c] border border-white/10 hover:border-amber-400/30 hover:bg-[#0d0d14] transition-all duration-300 shadow-xl"
                >
                  <div className="mb-5 inline-flex rounded-2xl bg-amber-500/10 p-3.5 border border-amber-400/20 group-hover:scale-105 transition-transform">
                    <Icon size={22} className="text-amber-400" />
                  </div>
                  <h4 className="mb-2.5 text-lg font-bold text-white tracking-tight">
                    {achievement.title}
                  </h4>
                  <p className="text-sm text-white/60 leading-relaxed font-light">
                    {achievement.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Certifications (4x2 desktop grid) */}
        <div>
          <motion.h3
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-8 text-xl font-semibold text-white flex items-center gap-3 tracking-tight"
          >
            <Award size={20} className="text-cyan-400" />
            Certifications
          </motion.h3>

          <div
            data-tour-section="achievements"
            data-tour-label="<Certifications.Grid />"
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {certificationsData.map((cert, i) => {
              const Icon = certIconMap[cert.icon] || Award;
              return (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.05, ease: [0.25, 1, 0.5, 1] }}
                  whileHover={{ y: -4 }}
                  className="group p-6 h-full rounded-[1.5rem] bg-[#07070c] border border-white/10 hover:border-cyan-400/30 hover:bg-[#0d0d14] transition-all duration-300 shadow-xl flex flex-col justify-between"
                >
                  <div>
                    <div className="mb-4 inline-flex rounded-xl bg-white/[0.04] p-3 border border-white/10 group-hover:bg-cyan-500/10 group-hover:border-cyan-400/25 transition-colors">
                      <Icon size={20} className="text-cyan-400/85 group-hover:text-cyan-300" />
                    </div>
                    <h4 className="mb-2 text-base font-bold text-white tracking-tight">
                      {cert.title}
                    </h4>
                  </div>
                  <p className="text-xs font-medium tracking-widest text-white/50 uppercase pt-2">
                    {cert.issuer}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

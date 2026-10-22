"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/Jeffreyryan2005",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/jeffreyryan05",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: "Email",
    href: "mailto:ryanrajesh0@gmail.com",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
];

export function Hero() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const section = document.querySelector(targetId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex flex-col items-center justify-center text-center px-4 sm:px-6 py-24 overflow-hidden"
    >
      <div className="gradient-orb" aria-hidden="true" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-7"
      >
        {/* Status Pill */}
        <motion.div variants={itemVariants} className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#161624]/90 border border-[rgba(139,137,166,0.2)] text-xs sm:text-sm font-mono text-[#8B89A6] backdrop-blur-md shadow-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[#E8E6F0] font-medium">Available for Opportunities</span>
          <span className="text-[rgba(139,137,166,0.5)]">|</span>
          <span className="text-amber-400 font-semibold">🥇 1st Place VISAI &apos;26</span>
        </motion.div>

        {/* Profile Avatar / Logo */}
        <motion.div variants={itemVariants} className="relative group">
          <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#6C63FF] via-[#9B63FF] to-[#FF6B6B] opacity-75 blur-md group-hover:opacity-100 transition duration-500 animate-pulse-glow" />
          <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-[#E8E6F0]/20 bg-[#161624]">
            <Image
              src="/profile.jpg"
              alt="Jeffrey Ryan R"
              fill
              priority
              className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        </motion.div>

        {/* Main Title & Subtitle */}
        <motion.div variants={itemVariants} className="flex flex-col items-center gap-3">
          <h1 className="font-[family-name:var(--font-outfit)] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-[#E8E6F0] leading-none">
            Jeffrey Ryan{" "}
            <span className="bg-gradient-to-r from-[#6C63FF] via-[#9B63FF] to-[#FF6B6B] bg-clip-text text-transparent">
              R
            </span>
          </h1>
          <p className="text-lg sm:text-xl font-medium text-[#6C63FF] tracking-wide font-mono mt-1">
            Software Developer &bull; AI Builder &bull; 4x Intern (Zoho Alum)
          </p>
        </motion.div>

        {/* Crisp positioning statement */}
        <motion.div variants={itemVariants}>
          <p className="text-base sm:text-lg text-[#8B89A6] max-w-2xl leading-relaxed">
            Final-year CS engineer building production-grade web systems &amp; generative AI applications. Engineered custom marketplace extensions for <span className="text-[#E8E6F0] font-medium">Zoho CRM, Desk &amp; Bigin</span>, won 1st Place at <span className="text-[#E8E6F0] font-medium">VISAI 2026</span>, and shipped across 4 internships.
          </p>
        </motion.div>

        {/* Interactive Stats Banner */}
        <motion.div variants={itemVariants} className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full max-w-2xl pt-2">
          <div className="p-3.5 rounded-xl bg-[#161624]/60 border border-[rgba(139,137,166,0.15)] backdrop-blur-sm">
            <div className="font-[family-name:var(--font-outfit)] text-2xl font-bold text-[#E8E6F0]">4</div>
            <div className="text-xs text-[#8B89A6] font-mono mt-0.5">Internships</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#161624]/60 border border-[rgba(139,137,166,0.15)] backdrop-blur-sm">
            <div className="font-[family-name:var(--font-outfit)] text-2xl font-bold text-amber-400">1st</div>
            <div className="text-xs text-[#8B89A6] font-mono mt-0.5">VISAI &apos;26 Hackathon</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#161624]/60 border border-[rgba(139,137,166,0.15)] backdrop-blur-sm">
            <div className="font-[family-name:var(--font-outfit)] text-2xl font-bold text-[#6C63FF]">8+</div>
            <div className="text-xs text-[#8B89A6] font-mono mt-0.5">Certifications</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#161624]/60 border border-[rgba(139,137,166,0.15)] backdrop-blur-sm">
            <div className="font-[family-name:var(--font-outfit)] text-2xl font-bold text-[#FF6B6B]">300+</div>
            <div className="text-xs text-[#8B89A6] font-mono mt-0.5">Contributions</div>
          </div>
        </motion.div>

        {/* Action Buttons & Socials */}
        <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a
            href="#projects"
            onClick={(e) => handleScroll(e, "#projects")}
            className="px-6 py-3 rounded-full bg-[#6C63FF] text-[#0C0C14] font-semibold text-sm hover:bg-[#5B53EE] transition-all duration-200 shadow-lg shadow-[#6C63FF]/25 hover:scale-105 active:scale-95"
          >
            Explore Projects
          </a>
          <a
            href="#experience"
            onClick={(e) => handleScroll(e, "#experience")}
            className="px-6 py-3 rounded-full bg-[#161624] border border-[rgba(139,137,166,0.25)] text-[#E8E6F0] font-medium text-sm hover:border-[#6C63FF] hover:bg-[#1e1e30] transition-all duration-200"
          >
            Work History
          </a>

          <div className="flex items-center gap-2 pl-2">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                aria-label={link.name}
                className="p-3 rounded-full bg-[#161624] border border-[rgba(139,137,166,0.15)] text-[#8B89A6] hover:text-[#E8E6F0] hover:border-[#6C63FF] hover:bg-[#1e1e30] hover:scale-105 active:scale-95 transition-all duration-200"
              >
                {link.icon}
              </a>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        onClick={(e) => handleScroll(e, "#about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 group cursor-pointer z-10"
        aria-label="Scroll to About section"
      >
        <span className="text-[11px] font-mono text-[#8B89A6] group-hover:text-[#E8E6F0] transition-colors tracking-widest uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg
            className="w-4 h-4 text-[#8B89A6] group-hover:text-[#E8E6F0] transition-colors"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
      </motion.a>
    </section>
  );
}

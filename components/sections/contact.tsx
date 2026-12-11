"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight, Check, Copy } from "lucide-react";
import { siteConfig, navLinks } from "@/lib/data";
import { KineticHeading } from "@/components/ui/kinetic-heading";
import { FooterSwarm } from "@/components/effects/footer-swarm";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full pt-36 pb-16 px-6 overflow-hidden bg-[#030303] scroll-mt-24"
    >
      {/* Ambient Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(6,182,212,0.05)_0%,rgba(0,0,0,0)_60%)] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="mx-auto max-w-[85rem] relative z-10 flex flex-col items-center text-center">
        <div
          data-tour-section="contact"
          data-tour-label="<CursorSwarm.JR.DEV />"
          className="w-full"
        >
          <FooterSwarm />
        </div>

        <div
          data-tour-section="contact"
          data-tour-label="<Contact.CTA />"
          className="flex flex-col items-center text-center w-fit max-w-full"
        >
          <KineticHeading
            as="h2"
            className="text-5xl md:text-7xl lg:text-[6.5rem] font-bold text-white font-[family-name:var(--font-space-grotesk)] tracking-tighter mb-8 leading-[0.95] justify-center"
          >
            Let&apos;s Build.
          </KineticHeading>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.25, 1, 0.5, 1] }}
            viewport={{ once: true }}
            className="text-lg md:text-2xl text-white/60 max-w-[46ch] font-light mb-12 leading-relaxed"
          >
            Currently open for new opportunities. Whether you have an engineering role, project idea, or just want to say hi, I&apos;d love to connect.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.25, 1, 0.5, 1] }}
            viewport={{ once: true }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href={`mailto:${siteConfig.email}`}
              className="group relative inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-bold text-black transition-all duration-300 hover:scale-[1.02] hover:bg-cyan-50 shadow-[0_0_40px_-10px_rgba(255,255,255,0.2)]"
            >
              <Mail size={18} />
              <span>Get in Touch</span>
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-4 text-sm font-medium text-white/80 transition-all hover:border-cyan-400/50 hover:text-white cursor-pointer"
            >
              {copied ? (
                <>
                  <Check size={16} className="text-emerald-400" />
                  <span className="text-emerald-300">Email Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={16} className="text-cyan-400" />
                  <span>{siteConfig.email}</span>
                </>
              )}
            </button>
          </motion.div>
        </div>

        <footer className="mt-28 pt-12 relative w-full flex flex-col items-center gap-10">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent" />

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between w-full gap-8">
            <div className="flex flex-col gap-3 text-left">
              <motion.button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                whileHover={{ scale: 1.05 }}
                className="text-2xl font-bold text-white font-[family-name:var(--font-space-grotesk)] text-left"
              >
                JR<span style={{ color: "var(--accent-primary)" }}>.</span>
              </motion.button>
              <p className="text-sm text-white/55 font-light max-w-[32ch]">
                Crafting scalable digital experiences with modern web technologies and applied AI.
              </p>
            </div>

            <nav className="flex flex-wrap items-center gap-x-6 gap-y-3" aria-label="Footer navigation">
              {navLinks.slice(0, 5).map((link) => (
                <button
                  key={link.href}
                  type="button"
                  onClick={() =>
                    document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="text-sm text-white/55 hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex flex-col-reverse md:flex-row items-center md:items-end justify-between w-full gap-6 pt-6 border-t border-white/[0.08]">
            <div className="flex flex-col items-center md:items-start gap-1.5">
              <p className="text-white/50 text-xs font-normal tracking-wide">
                © {new Date().getFullYear()} Jeffrey Ryan R. All rights reserved.
              </p>
              <p className="text-white/40 text-xs font-light tracking-wider">
                Built with Next.js &amp; Framer Motion
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-6">
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-white/60 hover:text-white transition-colors duration-200 text-sm font-medium"
              >
                Email
              </a>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-white transition-colors duration-200 text-sm font-medium"
              >
                GitHub
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-white transition-colors duration-200 text-sm font-medium"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}

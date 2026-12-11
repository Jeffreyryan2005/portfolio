"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Play, X } from "lucide-react";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";

interface NavbarProps {
  onReplayBuild?: () => void;
}

export function Navbar({ onReplayBuild }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveSection("contact");
        return;
      }

      const sectionIds = [...navLinks].map((link) => link.href.replace("#", "")).reverse();
      let found = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            found = id;
            break;
          }
        }
      }
      setActiveSection(found);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={cn(
          "fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300",
          isScrolled
            ? "py-4 bg-[#030303]/85 backdrop-blur-xl border-b border-white/[0.08]"
            : "py-6 bg-transparent"
        )}
        aria-label="Primary navigation"
      >
        <div className="mx-auto flex w-full max-w-[85rem] items-center justify-between px-6">
          <motion.button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-lg font-bold tracking-tight text-white font-[family-name:var(--font-space-grotesk)]"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Scroll to top"
          >
            JR<span style={{ color: "var(--accent-primary)" }}>.</span>
          </motion.button>

          <div className="hidden lg:flex items-center gap-1.5">
            {navLinks.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => scrollTo(link.href)}
                  className={cn(
                    "relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 rounded-full whitespace-nowrap",
                    isActive ? "text-white" : "text-white/55 hover:text-white/95"
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeSection"
                      className="absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full"
                      style={{
                        backgroundImage:
                          "linear-gradient(to right, var(--accent-primary), var(--accent-secondary))",
                      }}
                      transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="hidden lg:flex items-center gap-2.5">
            {onReplayBuild && (
              <button
                type="button"
                onClick={onReplayBuild}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-mono font-medium text-white/85 whitespace-nowrap transition-all hover:border-white/35 hover:bg-white/10 hover:text-white"
                title="Replay multiplayer swarm build animation"
              >
                <Play
                  size={11}
                  className="fill-current"
                  style={{ color: "var(--accent-primary)" }}
                />
                <span>Swarm Build</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => scrollTo("#contact")}
              className="rounded-full border border-white/20 px-5 py-2 text-sm font-medium text-white/85 whitespace-nowrap transition-all hover:border-cyan-400/50 hover:text-cyan-300 hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]"
            >
              Get in Touch
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white/80 hover:text-white transition-colors p-1.5"
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#0a0a0f]/95 backdrop-blur-2xl flex flex-col items-center justify-center lg:hidden"
          >
            <nav className="flex flex-col items-center gap-6" aria-label="Mobile navigation">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  type="button"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.04, duration: 0.25 }}
                  onClick={() => scrollTo(link.href)}
                  className="text-2xl font-medium text-white/80 hover:text-cyan-400 transition-colors"
                >
                  {link.label}
                </motion.button>
              ))}
              {onReplayBuild && (
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onReplayBuild();
                  }}
                  className="mt-2 inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-5 py-2.5 text-sm font-mono text-cyan-300"
                >
                  <Play size={14} className="fill-current" />
                  <span>Replay Swarm Build</span>
                </button>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

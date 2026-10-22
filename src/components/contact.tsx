"use client";

import { MotionSection } from "@/components/motion";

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
    href: "https://linkedin.com/in/jeffreyryan05",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-24 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto text-center">
        <MotionSection>
          <p className="section-label font-[family-name:var(--font-fira-code)]">
            06 — Contact
          </p>
          <h2 className="section-title text-center">Get In Touch</h2>
        </MotionSection>

        <MotionSection delay={0.1}>
          <p className="text-[#8B89A6] text-base sm:text-lg leading-relaxed mb-8 max-w-lg mx-auto">
            I&apos;m currently looking for new opportunities and my inbox is always
            open. Whether you have a project in mind, a question, or just want to
            say hi — I&apos;d love to hear from you.
          </p>

          <a
            href="mailto:ryanrajesh0@gmail.com"
            className="inline-flex items-center gap-2 px-8 py-3.5 text-base font-medium text-[#0C0C14] bg-[#6C63FF] rounded-full hover:bg-[#5B53EE] hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg shadow-[#6C63FF]/25"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            Say Hello
          </a>
        </MotionSection>

        <MotionSection delay={0.2} className="mt-12">
          <div className="flex items-center justify-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.name}
                className="p-3 rounded-full bg-[#161624] border border-[rgba(139,137,166,0.15)] text-[#8B89A6] hover:text-[#E8E6F0] hover:border-[rgba(139,137,166,0.3)] hover:bg-[#1e1e30] transition-all duration-200"
              >
                {link.icon}
              </a>
            ))}
          </div>
        </MotionSection>
      </div>

      {/* Footer */}
      <footer className="mt-20 pt-8 border-t border-[rgba(139,137,166,0.1)]">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8B89A6]/60">
          <p className="font-[family-name:var(--font-fira-code)]">
            Built by Ryan · 2026
          </p>
          <p className="font-[family-name:var(--font-fira-code)]">
            Next.js + Tailwind + Framer Motion
          </p>
        </div>
      </footer>
    </section>
  );
}

"use client";

import { MotionSection } from "@/components/motion";

interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  tag: string;
  bullets: string[];
  tech: string[];
}

const experiences: ExperienceItem[] = [
  {
    company: "Zoho Corporation",
    role: "Software Developer / Marketplace Intern",
    period: "Jul 2026 – Aug 2026",
    location: "Chennai / Remote",
    tag: "Enterprise Extensions",
    bullets: [
      "Engineered full marketplace extensions using the Zoho Extension Toolkit (ZET) for Zoho CRM, Bigin, and Zoho Desk.",
      "Architected secure REST integrations across Zoho Mail, Cliq, and Books with OAuth 2.0 flows and inter-widget communication protocols.",
      "Shipped an AI-Powered Customer Support Assistant delivering unified ticket triage, duplicate ticket detection, and context-aware auto-replies.",
    ],
    tech: ["JavaScript", "Zoho SDK / ZET", "OAuth 2.0", "REST APIs", "Webhooks"],
  },
  {
    company: "AdroIT Technologies",
    role: "Data Analysis Intern",
    period: "Mar 2026 – Apr 2026",
    location: "Virtual",
    tag: "Business Intelligence",
    bullets: [
      "Built interactive enterprise dashboards, KPI scorecards, and multi-dimensional reports using IBM Cognos Analytics.",
      "Processed and cleansed complex datasets to derive actionable business insights and support data-driven decision making.",
    ],
    tech: ["IBM Cognos", "Data Analytics", "KPI Dashboards", "Data Modeling"],
  },
  {
    company: "Infosys Springboard",
    role: "Web Developer Intern",
    period: "Oct 2025 – Dec 2025",
    location: "Virtual",
    tag: "Full-Stack Civic Tech",
    bullets: [
      "Designed and developed a civic engagement & resource-scheduling platform featuring role-based access control and real-time voting.",
      "Optimized PostgreSQL database schemas and engineered scalable backend API workflows with secure authentication.",
    ],
    tech: ["React", "Node.js", "PostgreSQL", "RBAC", "REST APIs"],
  },
  {
    company: "Digisailor",
    role: "Full Stack Developer Intern",
    period: "Jan 2025 – Feb 2025",
    location: "Tirunelveli, India",
    tag: "Client Solutions",
    bullets: [
      "Developed high-performance client web applications utilizing Next.js, TypeScript, and modern CSS architectures.",
      "Created backend API endpoints with PostgreSQL and Prisma ORM, translating client specifications into production-ready UI components.",
    ],
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "TailwindCSS"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 max-w-4xl mx-auto">
      <MotionSection>
        <p className="section-label font-[family-name:var(--font-fira-code)]">
          03 — Experience
        </p>
        <h2 className="section-title">Where I&apos;ve Built &amp; Shipped</h2>
      </MotionSection>

      <div className="relative border-l border-[#6C63FF]/30 ml-2 sm:ml-4 pl-6 sm:pl-8 space-y-10 mt-10">
        {experiences.map((exp, index) => (
          <MotionSection
            key={exp.company}
            delay={index * 0.1}
            className="relative group"
          >
            {/* Accent dot on the vertical timeline */}
            <span
              className="absolute -left-[calc(1.5rem+6px)] sm:-left-[calc(2rem+6px)] top-6 w-3 h-3 rounded-full bg-[#6C63FF] ring-4 ring-[#0C0C14] group-hover:scale-125 group-hover:bg-amber-400 transition-all duration-300"
              aria-hidden="true"
            />

            {/* Role Card */}
            <article className="card p-6 sm:p-7 hover:border-[#6C63FF]/40 transition-all duration-300">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h3 className="font-[family-name:var(--font-outfit)] text-xl font-bold text-[#E8E6F0] group-hover:text-[#6C63FF] transition-colors">
                      {exp.company}
                    </h3>
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-[rgba(108,99,255,0.15)] text-[#6C63FF] border border-[rgba(108,99,255,0.3)]">
                      {exp.tag}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-emerald-400 mt-1">
                    {exp.role}
                  </p>
                </div>
                <div className="flex flex-col sm:items-end text-xs font-mono text-[#8B89A6] shrink-0 mt-1 sm:mt-0">
                  <span className="bg-[#0C0C14] px-3 py-1 rounded-full border border-[rgba(139,137,166,0.15)]">
                    {exp.period}
                  </span>
                  <span className="text-[11px] text-[#8B89A6]/70 mt-1">{exp.location}</span>
                </div>
              </div>

              <ul className="space-y-2 mt-4 text-[#8B89A6] text-sm leading-relaxed">
                {exp.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5">
                    <span className="text-[#6C63FF] mt-1 shrink-0 text-xs">▸</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-[rgba(139,137,166,0.1)]">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono px-2.5 py-1 rounded bg-[#0C0C14] text-[#E8E6F0]/80 border border-[rgba(139,137,166,0.15)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          </MotionSection>
        ))}
      </div>
    </section>
  );
}

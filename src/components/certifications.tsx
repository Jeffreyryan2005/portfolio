"use client";

import { MotionSection, StaggerContainer, StaggerItem } from "@/components/motion";

interface RecognitionItem {
  title: string;
  issuer: string;
  date: string;
  type: "award" | "cert" | "hackathon";
  badge: string;
  detail?: string;
}

const recognitions: RecognitionItem[] = [
  // Awards & Hackathons
  {
    title: "1st Place Winner — VISAI 2026 Hackathon",
    issuer: "Vel Tech Chennai",
    date: "2026",
    type: "award",
    badge: "Champion",
    detail: "AI-Powered Centralized Email Triage System",
  },
  {
    title: "Buddy Professional of the Year (2025–2026)",
    issuer: "SCAD College of Engineering & Technology",
    date: "2026",
    type: "award",
    badge: "Excellence",
    detail: "Awarded during Annual Day as 3rd Year CSE Student",
  },
  {
    title: "Bharatiya Antariksh Space Hackathon Participant",
    issuer: "ISRO × Hack2Skill",
    date: "2026",
    type: "hackathon",
    badge: "SpaceTech",
    detail: "Real-world space technology challenge solving satellite/payload problem statements",
  },
  {
    title: "Microsoft Agents League Hackathon",
    issuer: "Microsoft × GitHub Copilot",
    date: "2026",
    type: "hackathon",
    badge: "AI Agents",
    detail: "Engineered SkillForge Career Skill Gap Analyzer",
  },
  {
    title: "Google Cloud Gen AI Academy APAC 2026",
    issuer: "Google Cloud × Hack2Skill",
    date: "2026",
    type: "cert",
    badge: "GenAI",
    detail: "Specialized generative artificial intelligence cloud architecture track",
  },
  // NPTEL Certifications
  {
    title: "Blockchain Technology",
    issuer: "NPTEL (IIT)",
    date: "2025",
    type: "cert",
    badge: "NPTEL",
    detail: "Decentralized ledgers, consensus algorithms, smart contracts & cryptography",
  },
  {
    title: "Cyber Security",
    issuer: "NPTEL (IIT)",
    date: "2025",
    type: "cert",
    badge: "NPTEL",
    detail: "Network defense, vulnerability assessments, cryptographic protocols & threat modeling",
  },
  {
    title: "Cloud Computing",
    issuer: "NPTEL (IIT)",
    date: "2025",
    type: "cert",
    badge: "NPTEL",
    detail: "Distributed virtualization, cloud storage architectures, multi-tenant infrastructure",
  },
  // Global Industry Certifications
  {
    title: "AWS Machine Learning Engineer Associate (MLA-C01)",
    issuer: "Amazon Web Services (AWS) × Coursera",
    date: "2026",
    type: "cert",
    badge: "AWS ML",
    detail: "Machine Learning pipeline design, model deployment & SageMaker engineering",
  },
  {
    title: "Meta Full Stack Developer Specialization",
    issuer: "Meta × Coursera",
    date: "2025",
    type: "cert",
    badge: "Meta",
    detail: "Full stack engineering, production database design, Django & React workflows",
  },
  {
    title: "Data Structures & Algorithms Specialization",
    issuer: "UC San Diego × Coursera",
    date: "2025",
    type: "cert",
    badge: "Algorithms",
    detail: "Graph algorithms, dynamic programming, string algorithms & algorithmic complexity",
  },
  {
    title: "Master The Art of Full Stack Development",
    issuer: "GUVI × IITM Research Park",
    date: "Oct 2024",
    type: "cert",
    badge: "GUVI",
    detail: "Credential ID: NP07Ed15m618O2C2e7 — Full stack web architecture & deployment",
  },
  {
    title: "Power BI Job Simulation",
    issuer: "PwC Switzerland × Forage",
    date: "Sep 2024",
    type: "cert",
    badge: "PwC",
    detail: "Credential ID: 6cRExkY8j2qbjC4xW — Corporate business intelligence dashboards",
  },
];

export function Certifications() {
  return (
    <section id="certifications" className="py-24 px-4 sm:px-6 max-w-5xl mx-auto">
      <MotionSection>
        <p className="section-label font-[family-name:var(--font-fira-code)]">
          05 — Credentials
        </p>
        <h2 className="section-title">Certifications, NPTEL &amp; Honors</h2>
      </MotionSection>

      <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
        {recognitions.map((item, index) => (
          <StaggerItem key={index}>
            <article
              className={`card p-5 h-full flex flex-col justify-between transition-all duration-300 ${
                item.type === "award"
                  ? "border-amber-400/30 hover:border-amber-400/60 bg-gradient-to-br from-[#161624] to-[#1e1a14]"
                  : "hover:border-[#6C63FF]/40"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`text-xs font-mono px-2 py-0.5 rounded-full ${
                      item.type === "award"
                        ? "bg-amber-400/20 text-amber-300 border border-amber-400/40"
                        : "bg-[rgba(108,99,255,0.15)] text-[#6C63FF] border border-[rgba(108,99,255,0.3)]"
                    }`}
                  >
                    {item.badge}
                  </span>
                  <span className="text-xs font-mono text-[#8B89A6]">{item.date}</span>
                </div>

                <h3
                  className={`font-[family-name:var(--font-outfit)] text-base font-bold ${
                    item.type === "award" ? "text-amber-300" : "text-[#E8E6F0]"
                  }`}
                >
                  {item.title}
                </h3>
                <p className="text-xs font-medium text-emerald-400 mt-0.5">{item.issuer}</p>

                {item.detail && (
                  <p className="text-xs text-[#8B89A6] mt-2 leading-relaxed">
                    {item.detail}
                  </p>
                )}
              </div>
            </article>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}

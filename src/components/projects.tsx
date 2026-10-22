"use client";

import { MotionSection, StaggerContainer, StaggerItem } from "@/components/motion";

interface ProjectItem {
  name: string;
  badge?: string;
  award?: string;
  description: string;
  highlights: string[];
  tech: string[];
  status: "AWARD" | "LIVE" | "REPO";
  url?: string;
  github?: string;
}

const projects: ProjectItem[] = [
  {
    name: "AI Email Triage System",
    badge: "Hackathon Winner",
    award: "🥇 1st Place — VISAI 2026 Hackathon (Vel Tech Chennai)",
    description:
      "Enterprise-grade email classification and auto-routing engine. Analyzes support and business incoming mail with NLP pipelines, categorizing intents and routing directly to specialized departments with high precision.",
    highlights: [
      "Built custom classification pipeline using TF-IDF vectorization & VADER sentiment analysis",
      "Automated ticket priority tagging and departmental routing via high-throughput FastAPI service",
      "Secured 1st Place out of competitive engineering teams at Vel Tech Chennai",
    ],
    tech: ["Python", "FastAPI", "NLP", "TF-IDF", "VADER", "scikit-learn"],
    status: "AWARD",
    github: "https://github.com/Jeffreyryan2005",
  },
  {
    name: "CelebrationAI",
    badge: "GenAI Challenge",
    description:
      "Real-time streaming AI event & celebration planner built for the PromptWars Challenge 5. Features automated budget variance calculation, dynamic milestone timelines, vendor checklist tracking, and countdowns.",
    highlights: [
      "Powered by Google Gemini 2.5 Flash with live streaming response generation",
      "Production hardened with Content Security Policy (CSP), strict rate-limiting & Zod schema validation",
      "Comprehensive test suite with 120 automated passing tests",
    ],
    tech: ["Next.js 16", "TypeScript", "Google Gemini 2.5", "TailwindCSS", "Zod"],
    status: "LIVE",
    github: "https://github.com/Jeffreyryan2005",
  },
  {
    name: "Amazon Market Gap Detector",
    badge: "ML Analytics",
    description:
      "ML-driven e-commerce gap analysis tool leveraging real-time RapidAPI product feeds. Evaluates competitor saturation, sentiment gaps, and commercial opportunities through weighted scoring algorithms.",
    highlights: [
      "Multi-layer data ingestion pipeline with automated sentiment extraction and similarity scoring",
      "Interactive data visualization dashboard for merchants seeking niche product categories",
    ],
    tech: ["React", "FastAPI", "Python", "scikit-learn", "TF-IDF", "RapidAPI"],
    status: "LIVE",
    url: "https://amazon-market-gap-detector.vercel.app",
    github: "https://github.com/Jeffreyryan2005",
  },
  {
    name: "SkillForge",
    badge: "Microsoft Hackathon",
    description:
      "AI Career Skill Gap Analyzer engineered solo in ~2 days for the Microsoft Agents League Hackathon 2026. Computes skill match percentages, renders interactive radar charts, and crafts personalized 30-day learning curricula.",
    highlights: [
      "Fast inference engine leveraging Groq's LLaMA 3.3 70B via a lightweight Flask microservice",
      "Polished UI built with Next.js 14 and Framer Motion animated visualizations",
    ],
    tech: ["Next.js 14", "Flask", "Groq LLaMA 3.3", "Framer Motion", "Python"],
    status: "LIVE",
    url: "https://skillforge-opal.vercel.app",
    github: "https://github.com/Jeffreyryan2005",
  },
  {
    name: "FIFA 26 Smart Guide",
    badge: "Accessibility & AI",
    description:
      "Multilingual GenAI tournament assistant for the FIFA World Cup 2026. Features stadium navigational advice in 5 languages, real-time simulated crowd heatmaps, and full WCAG 2.1 accessibility.",
    highlights: [
      "Implemented Web Speech API for bi-directional text-to-speech voice interaction",
      "Hardened backend with Helmet headers, CORS policies, and IP rate limiters",
    ],
    tech: ["Node.js", "Express", "Google Gemini", "Web Speech API", "WCAG 2.1"],
    status: "REPO",
    github: "https://github.com/Jeffreyryan2005",
  },
  {
    name: "PathFinder",
    badge: "Algorithms & GIS",
    description:
      "Geographical route optimization and visualization platform using OpenStreetMap data. Features real-time visual execution of A*, Dijkstra's, and Breadth-First Search (BFS) graph pathfinding algorithms.",
    highlights: [
      "Interactive node weighting, custom obstacle placement, and latency benchmark comparisons",
      "Clean separation of algorithmic graph logic from map presentation layers",
    ],
    tech: ["Python", "DSA Graph Algorithms", "A*", "Dijkstra", "OpenStreetMap API"],
    status: "REPO",
    github: "https://github.com/Jeffreyryan2005/PathFinder",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 px-4 sm:px-6 max-w-5xl mx-auto">
      <MotionSection>
        <div className="mb-12">
          <p className="section-label font-[family-name:var(--font-fira-code)]">
            02 — Selected Works
          </p>
          <h2 className="section-title">Production Systems &amp; Hackathon Builds</h2>
        </div>
      </MotionSection>

      <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <StaggerItem key={index}>
            <article className="card p-7 h-full flex flex-col justify-between group hover:border-[#6C63FF]/40 transition-all duration-300">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-[#161624] text-[#6C63FF] border border-[rgba(108,99,255,0.3)]">
                    {project.badge}
                  </span>
                  {project.award && (
                    <span className="text-xs font-semibold text-amber-400 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">
                      {project.award}
                    </span>
                  )}
                </div>

                <h3 className="font-[family-name:var(--font-outfit)] text-2xl font-bold text-[#E8E6F0] mb-2 group-hover:text-[#6C63FF] transition-colors">
                  {project.name}
                </h3>

                <p className="text-[#8B89A6] text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                <ul className="space-y-1.5 mb-5 text-xs text-[#8B89A6]/90">
                  {project.highlights.map((h, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-2">
                      <span className="text-emerald-400 shrink-0">✓</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-5 pt-3 border-t border-[rgba(139,137,166,0.1)]">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#0C0C14] text-[#E8E6F0]/80 border border-[rgba(139,137,166,0.15)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0C0C14] bg-[#6C63FF] px-4 py-2 rounded-full hover:bg-[#5B53EE] transition-colors"
                    >
                      Live Demo ↗
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[#8B89A6] hover:text-[#E8E6F0] border border-[rgba(139,137,166,0.2)] px-3.5 py-2 rounded-full hover:border-[#6C63FF] transition-colors"
                    >
                      Source Code
                    </a>
                  )}
                </div>
              </div>
            </article>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}

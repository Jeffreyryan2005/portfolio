"use client";

import { MotionSection, StaggerContainer, StaggerItem } from "@/components/motion";

interface SkillCategory {
  title: string;
  badge: string;
  skills: { name: string; highlight?: boolean }[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    badge: "Core",
    skills: [
      { name: "Python", highlight: true },
      { name: "TypeScript", highlight: true },
      { name: "JavaScript", highlight: true },
      { name: "Java" },
      { name: "C" },
      { name: "HTML5 / CSS3" },
    ],
  },
  {
    title: "Frontend & UI Engineering",
    badge: "Web",
    skills: [
      { name: "React 19", highlight: true },
      { name: "Next.js 14/15/16", highlight: true },
      { name: "Tailwind CSS v4", highlight: true },
      { name: "Framer Motion" },
      { name: "Figma" },
      { name: "Responsive UI Architecture" },
    ],
  },
  {
    title: "Backend & Systems",
    badge: "Services",
    skills: [
      { name: "Node.js", highlight: true },
      { name: "FastAPI", highlight: true },
      { name: "Express.js", highlight: true },
      { name: "Flask" },
      { name: "REST APIs" },
      { name: "Role-Based Access Control (RBAC)" },
    ],
  },
  {
    title: "Databases & Storage",
    badge: "Data",
    skills: [
      { name: "PostgreSQL", highlight: true },
      { name: "Prisma ORM", highlight: true },
      { name: "MongoDB" },
      { name: "MySQL" },
      { name: "Database Schema Optimization" },
    ],
  },
  {
    title: "AI, ML & NLP",
    badge: "Intelligent Systems",
    skills: [
      { name: "Google Gemini 2.0 / 2.5", highlight: true },
      { name: "Groq LLaMA 3.3 70B", highlight: true },
      { name: "scikit-learn" },
      { name: "TF-IDF Vectorization" },
      { name: "VADER Sentiment" },
      { name: "Pandas & NumPy" },
      { name: "TensorFlow" },
    ],
  },
  {
    title: "Enterprise Ecosystems & DevOps",
    badge: "Infrastructure",
    skills: [
      { name: "Zoho Extension Toolkit (ZET)", highlight: true },
      { name: "Zoho CRM / Desk SDK" },
      { name: "OAuth 2.0 & Webhooks", highlight: true },
      { name: "IBM Cognos Analytics" },
      { name: "AWS (S3, EC2, SageMaker)" },
      { name: "Docker & Git / GitHub" },
      { name: "Vercel & Render" },
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6 max-w-5xl mx-auto">
      <MotionSection>
        <p className="section-label font-[family-name:var(--font-fira-code)]">
          04 — Skills &amp; Stack
        </p>
        <h2 className="section-title">Technical Capabilities</h2>
      </MotionSection>

      <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
        {skillCategories.map((category) => (
          <StaggerItem key={category.title}>
            <div className="card p-6 h-full flex flex-col justify-between hover:border-[#6C63FF]/30 transition-all duration-300">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-[family-name:var(--font-outfit)] text-base font-bold text-[#E8E6F0]">
                    {category.title}
                  </h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[rgba(108,99,255,0.15)] text-[#6C63FF] border border-[rgba(108,99,255,0.25)]">
                    {category.badge}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={`text-xs font-mono px-2.5 py-1 rounded transition-colors ${
                        skill.highlight
                          ? "bg-[#6C63FF]/15 text-[#E8E6F0] border border-[#6C63FF]/30 font-medium"
                          : "bg-[#0C0C14] text-[#8B89A6] border border-[rgba(139,137,166,0.15)] hover:text-[#E8E6F0]"
                      }`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}

"use client";

import { MotionSection } from "@/components/motion";

const education = [
  {
    degree: "B.E. Computer Science and Engineering",
    school: "SCAD College of Engineering & Technology",
    location: "Tirunelveli, Tamil Nadu",
    period: "Sep 2023 – Sep 2027",
    score: "CGPA: 7.6 / 10",
    highlights: "Buddy Professional of the Year (2025–2026) • Active Hackathon Competitor",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    school: "Bell Matric. Hr. Sec. School",
    location: "Palayamkottai, Tirunelveli",
    period: "Jun 2022 – Mar 2023",
    score: "Score: 75%",
    highlights: "Focus on Computer Science & Mathematics",
  },
];

export function About() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 max-w-4xl mx-auto">
      <MotionSection>
        <p className="section-label font-[family-name:var(--font-fira-code)]">
          01 — About Me
        </p>
        <h2 className="section-title">Engineering Reliable Systems &amp; Practical AI</h2>
      </MotionSection>

      <MotionSection delay={0.1} className="mb-12">
        <div className="space-y-4 text-[#8B89A6] text-base sm:text-lg leading-relaxed max-w-3xl">
          <p>
            I&apos;m a software developer and final-year Computer Science &amp; Engineering student with hands-on experience spanning enterprise platform integrations, full-stack web applications, and production machine learning pipelines.
          </p>
          <p>
            Across four engineering internships — <strong className="text-[#E8E6F0]">Zoho Corporation</strong>, <strong className="text-[#E8E6F0]">Digisailor</strong>, <strong className="text-[#E8E6F0]">AdroIT Technologies</strong>, and <strong className="text-[#E8E6F0]">Infosys Springboard</strong> — I&apos;ve engineered custom marketplace extensions (Zoho CRM, Desk, and Bigin), built end-to-end full-stack web platforms, and constructed business intelligence dashboards.
          </p>
          <p>
            When I&apos;m not building enterprise tools, I compete in hackathons. Recently, I won <strong className="text-amber-400">1st Place at the VISAI 2026 Hackathon</strong> (Vel Tech Chennai) with an AI-powered email triage routing engine, and shipped projects across ISRO&apos;s Bharatiya Antariksh challenge and Microsoft Agents League.
          </p>
        </div>
      </MotionSection>

      {/* Education Cards */}
      <MotionSection delay={0.2}>
        <h3 className="font-[family-name:var(--font-outfit)] text-xl font-bold text-[#E8E6F0] mb-4 flex items-center gap-2.5">
          <svg
            className="w-5 h-5 text-[#6C63FF]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"
            />
          </svg>
          Education Background
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {education.map((edu) => (
            <article key={edu.degree} className="card p-6">
              <span className="font-mono text-xs text-[#6C63FF] bg-[rgba(108,99,255,0.1)] px-2.5 py-0.5 rounded-full border border-[rgba(108,99,255,0.2)]">
                {edu.period}
              </span>
              <h4 className="font-[family-name:var(--font-outfit)] text-lg font-bold text-[#E8E6F0] mt-3 mb-1">
                {edu.degree}
              </h4>
              <p className="text-sm text-emerald-400 font-medium mb-1">{edu.school}</p>
              <p className="text-xs text-[#8B89A6] mb-3">{edu.location}</p>
              <div className="flex items-center justify-between text-xs font-mono pt-3 border-t border-[rgba(139,137,166,0.1)]">
                <span className="text-[#E8E6F0] font-semibold">{edu.score}</span>
              </div>
              <p className="text-xs text-[#8B89A6] mt-2 leading-relaxed">{edu.highlights}</p>
            </article>
          ))}
        </div>
      </MotionSection>
    </section>
  );
}

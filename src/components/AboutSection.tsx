"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { portfolioData } from "@/data/portfolio";
import { EngineeringPillarIllustration } from "./ProjectVisuals";
import { retroSound } from "@/lib/audio";

interface AboutSectionProps {
  soundEnabled: boolean;
}

const PILLARS = [
  {
    id: "fullstack" as const,
    title: "Full-Stack Web & 3D UI",
    subtitle: "React 19 • Next.js • TypeScript • Three.js",
    description:
      "Building responsive web applications, bilingual knowledge hubs, and interactive 3D Three.js portals backed by clean component architecture, Tailwind CSS design tokens, and Motion animations.",
    deliverables: ["Responsive Web Apps", "3D Interactive Scenes", "Design Systems"],
  },
  {
    id: "backend" as const,
    title: "Backend, Data & Mobile",
    subtitle: "Laravel 12 • Supabase • Kotlin • MySQL",
    description:
      "Designing relational database schemas, Laravel MVC & REST APIs, Supabase PostgreSQL RLS & Realtime sync, and native Android (Kotlin & Jetpack Compose) interfaces for real-time workflows.",
    deliverables: ["REST API & RLS Security", "Real-Time Sync", "Android & Mobile UX"],
  },
  {
    id: "ai" as const,
    title: "Product Leadership & UX",
    subtitle: "Figma • FL & FP • Agile Team",
    description:
      "Combining hands-on Figma interactive prototyping and user journey mapping with proven leadership as a BINUS Freshman Leader (FL) and Freshman Partner (FP) mentoring 30+ students in communication, planning, and teamwork.",
    deliverables: ["Figma Prototypes", "User-Centered UX", "Team Facilitation"],
  },
];

const ROLE_HIGHLIGHTS = [
  {
    role: "Full-Stack / Web Dev Intern",
    whyFit:
      "Ready to own features end to end across frontend UI, backend APIs, and relational databases. Experienced shipping React 19, TypeScript, Next.js, Three.js, Laravel 12, MySQL, and Supabase applications in collaborative and solo environments.",
    keyTech: ["React / Next.js", "TypeScript", "Laravel 12 (PHP)", "Supabase & MySQL", "Tailwind CSS"],
  },
  {
    role: "Frontend / UI-UX Intern",
    whyFit:
      "Focused on component architecture, responsive design systems, and interactive user flows. Built bilingual multi-theme 3D web portals (Website Rolleum), Figma mobile prototypes (Takarasa), and B2B corporate web experiences (CanopyMembrane).",
    keyTech: ["React & TypeScript", "Three.js / R3F", "Tailwind & Motion", "Figma Prototyping", "Responsive Web"],
  },
  {
    role: "Mobile / Application Dev Intern",
    whyFit:
      "Comfortable developing Android and multi-platform client experiences backed by real-time cloud sync. Contributed to D&D Campaign Companion (Kotlin, Jetpack Compose, Material 3, Supabase Realtime) and Sinar Abadi mobile logistics.",
    keyTech: ["Kotlin & Compose", "Supabase Realtime", "RESTful APIs", "Golang / C++", "Git & GitHub"],
  },
];

export function AboutSection({ soundEnabled }: AboutSectionProps) {
  const { profile } = portfolioData;
  const [selectedRoleIdx, setSelectedRoleIdx] = useState(0);

  return (
    <section id="about" data-reveal className="relative py-16 md:py-20 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="max-w-6xl mx-auto px-4">
        <div data-reveal-item={0} className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-4 border-b border-[var(--border-brass)]">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-ember)] inline-block" />
              <span className="font-mono text-[11px] font-semibold tracking-widest text-[var(--accent-gold)] uppercase">
                01 // The Adventurer&apos;s Guild
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              WHAT I DO &amp; BRING TO A TEAM
            </h2>
          </div>
          <p className="font-mono text-xs text-[var(--text-muted)] max-w-md">
            Core capabilities across Full-Stack Web, Mobile, 3D Interactive UI, and Student Leadership — ready for 2026 internships.
          </p>
        </div>

        {/* 3 Engineering Pillars */}
        <div data-reveal className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {PILLARS.map((pillar, i) => (
            <div key={pillar.id} data-reveal-item={i} className="h-full">
              <div className="h-full dungeon-card dungeon-card-interactive rounded-xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-start gap-4 mb-4">
                    <EngineeringPillarIllustration type={pillar.id} />
                    <div>
                      <h3 className="font-display text-base font-bold text-[var(--text-primary)] leading-snug">
                        {pillar.title}
                      </h3>
                      <p className="font-mono text-[11px] font-semibold text-[var(--accent-ember)] mt-1">
                        {pillar.subtitle}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-[var(--border-subtle)] flex flex-wrap gap-1.5">
                  {pillar.deliverables.map((d) => (
                    <span
                      key={d}
                      className="text-[11px] font-mono font-medium bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded px-2.5 py-0.5 text-[var(--text-secondary)]"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recruiter Role Matcher */}
        <div data-reveal-item={1} className="dungeon-panel rounded-xl p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4 mb-6">
            <div>
              <span className="font-mono text-[10px] tracking-widest text-[var(--accent-arcane)] uppercase font-bold block mb-1">
                RECRUITER ROLE MATCHER
              </span>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                How I Fit Your Open Internship Role
              </h3>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Target Internship Roles">
              {ROLE_HIGHLIGHTS.map((item, idx) => {
                const isSelected = selectedRoleIdx === idx;
                return (
                  <button
                    key={item.role}
                    type="button"
                    suppressHydrationWarning
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      if (soundEnabled) retroSound.playSelect();
                      setSelectedRoleIdx(idx);
                    }}
                    className={`relative dungeon-btn rounded-lg px-3.5 py-2 font-mono text-[11px] font-semibold overflow-hidden ${
                      isSelected
                        ? "text-[#0e0c0a] border-[var(--accent-gold)]"
                        : "bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                    }`}
                  >
                    {isSelected ? (
                      <motion.span
                        layoutId="dungeon-role-tab"
                        transition={{ type: "spring", duration: 0.3, bounce: 0.12 }}
                        className="absolute inset-0 bg-[var(--accent-gold)]"
                        aria-hidden="true"
                      />
                    ) : null}
                    <span className="relative z-10">{item.role}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={ROLE_HIGHLIGHTS[selectedRoleIdx].role}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-7 space-y-2.5">
                <p className="font-mono text-xs font-bold text-[var(--accent-arcane)] uppercase tracking-wider">
                  Alignment &bull; {ROLE_HIGHLIGHTS[selectedRoleIdx].role}
                </p>
                <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
                  {ROLE_HIGHLIGHTS[selectedRoleIdx].whyFit}
                </p>
                <p className="text-xs text-[var(--text-muted)] pt-1 leading-relaxed">
                  {profile.about}
                </p>
              </div>

              <div className="lg:col-span-5 bg-[var(--bg-surface)] border border-[var(--border-brass)] rounded-lg p-4">
                <p className="font-mono text-[10px] tracking-widest text-[var(--accent-gold)] uppercase font-bold mb-3">
                  Core Competencies for This Role
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {ROLE_HIGHLIGHTS[selectedRoleIdx].keyTech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 bg-[var(--accent-arcane)]/10 border border-[var(--accent-arcane)]/40 rounded text-xs font-mono font-semibold text-[var(--accent-arcane)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono">
                  <span className="text-[var(--text-muted)]">Education:</span>
                  <span className="font-bold text-[var(--text-primary)]">BINUS University (CS &bull; GPA {profile.gpa})</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

"use client";

import { portfolioData } from "@/data/portfolio";
import {
  DungeonCheckIcon,
  DungeonDownloadIcon,
  DungeonExternalIcon,
  DungeonScrollIcon,
} from "./DungeonIcons";
import { retroSound } from "@/lib/audio";

interface ResumeSectionProps {
  soundEnabled: boolean;
}

export function ResumeSection({ soundEnabled }: ResumeSectionProps) {
  const { profile, resume } = portfolioData;

  const handleDownloadSound = () => {
    if (soundEnabled) {
      retroSound.playCoin();
    }
  };

  return (
    <section id="resume" data-reveal className="relative py-16 md:py-20 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
      <div className="max-w-6xl mx-auto px-4">
        <div data-reveal-item={0} className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 mb-10 pb-4 border-b border-[var(--border-brass)]">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-arcane)] inline-block" />
              <span className="font-mono text-[11px] font-semibold tracking-widest text-[var(--accent-gold)] uppercase">
                06 // The Official Scroll
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              CURRICULUM VITAE
            </h2>
          </div>

          <p className="font-mono text-xs text-[var(--text-muted)] max-w-sm">
            Download formal ATS-optimized resume for Software Engineering, Frontend, Full-Stack, or Mobile internship review.
          </p>
        </div>

        <div data-reveal className="dungeon-panel rounded-xl p-6 sm:p-8">
          <div data-reveal-item={0} className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3.5 mb-6">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-emerald)] inline-block" />
              <span className="font-mono text-xs font-bold text-[var(--text-primary)]">
                SCROLL ID: EDW-2026-CV
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] font-bold bg-[var(--accent-emerald)]/15 text-[var(--accent-emerald)] border border-[var(--accent-emerald)]/40 rounded px-2.5 py-0.5">
                STATUS: {resume.status.toUpperCase()}
              </span>
              <span className="font-mono text-[10px] font-semibold bg-[var(--accent-gold)]/10 text-[var(--accent-gold)] border border-[var(--accent-gold)]/40 rounded px-2.5 py-0.5">
                {resume.format}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div data-reveal-item={1} className="lg:col-span-7 space-y-4">
              <div>
                <span className="font-mono text-[10px] font-bold tracking-widest text-[var(--accent-ember)] uppercase block">
                  CANDIDATE DOSSIER
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] mt-1">
                  {profile.fullName}
                </h3>
                <p className="font-mono text-xs sm:text-sm text-[var(--accent-gold)] mt-0.5">
                  {profile.guild} &mdash; B.Comp.Sc. ({profile.major}) &bull; GPA {profile.gpa}
                </p>
              </div>

              <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-lg p-4 text-sm text-[var(--text-secondary)] leading-relaxed">
                Former <strong>Freshman Leader (FL)</strong> &amp; <strong>Freshman Partner (FP)</strong> at BINUS University First Year Program &amp; Computer Science undergraduate experienced in shipping production-ready full-stack web apps, interactive 3D web portals, and real-time Android/Supabase companions.
              </div>

              <div className="space-y-2.5 pt-1">
                <p className="font-mono text-[10px] font-bold tracking-widest text-[var(--accent-gold)] uppercase">
                  KEY EVALUATION HIGHLIGHTS
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-0.5 text-[var(--accent-arcane)] shrink-0">
                      <DungeonCheckIcon size={14} />
                    </span>
                    <span>
                      <strong className="text-[var(--text-primary)]">Full-Stack &amp; 3D Web:</strong> React 19, Next.js, TypeScript, Three.js / R3F, Tailwind CSS, Laravel 12 (PHP), MySQL, and Supabase.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-0.5 text-[var(--accent-arcane)] shrink-0">
                      <DungeonCheckIcon size={14} />
                    </span>
                    <span>
                      <strong className="text-[var(--text-primary)]">Mobile &amp; Real-Time Systems:</strong> Kotlin, Jetpack Compose, Material 3, Supabase Realtime &amp; RLS, RESTful APIs, and Figma UI/UX prototyping.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-0.5 text-[var(--accent-arcane)] shrink-0">
                      <DungeonCheckIcon size={14} />
                    </span>
                    <span>
                      <strong className="text-[var(--text-primary)]">Leadership &amp; Collaboration:</strong> BINUS Freshman Leader (FL) &amp; Freshman Partner (FP) mentoring 30+ incoming students, seminar facilitation, and cross-functional team project delivery.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div data-reveal-item={2} className="lg:col-span-5 flex flex-col justify-center">
              <div className="bg-[var(--bg-surface)] border border-[var(--border-brass)] rounded-xl p-6 text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-gold)] flex items-center justify-center text-[var(--accent-gold)]">
                  <DungeonScrollIcon size={30} />
                </div>

                <div>
                  <h4 className="font-mono text-xs sm:text-sm font-bold text-[var(--text-primary)] break-all">
                    {resume.fileName}
                  </h4>
                  <p className="font-mono text-xs text-[var(--text-muted)] mt-1">
                    Updated for 2026 Software, Web &amp; Mobile Internships
                  </p>
                </div>

                <div className="space-y-2.5 pt-1">
                  <a
                    href={resume.fileUrl}
                    download={resume.fileName}
                    onClick={handleDownloadSound}
                    suppressHydrationWarning
                    className="dungeon-btn w-full rounded-lg py-3 bg-[var(--accent-ember)] hover:bg-[var(--accent-ember-hover)] text-white font-mono text-xs font-bold tracking-wider flex items-center justify-center gap-2"
                    title="Click to download PDF resume"
                  >
                    <DungeonDownloadIcon size={15} />
                    <span>DOWNLOAD CV (PDF)</span>
                  </a>

                  <a
                    href={resume.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundEnabled && retroSound.playSelect()}
                    suppressHydrationWarning
                    className="dungeon-btn w-full rounded-lg py-2.5 bg-[var(--bg-elevated)] text-[var(--accent-gold)] font-mono text-xs font-semibold tracking-wider flex items-center justify-center gap-2"
                    title="Open PDF directly in browser"
                  >
                    <DungeonExternalIcon size={14} />
                    <span>PREVIEW IN BROWSER</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

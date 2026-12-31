"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "motion/react";
import { portfolioData } from "@/data/portfolio";
import { PlayerCard } from "./PlayerCard";
import {
  DungeonArrowRightIcon,
  DungeonDownloadIcon,
  DungeonExternalIcon,
  DungeonFlameIcon,
} from "./DungeonIcons";
import { retroSound } from "@/lib/audio";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const HERO_ROLES = [
  "Full-Stack Web Developer",
  "React, Next.js & Three.js Engineer",
  "Android (Kotlin) & Mobile Builder",
  "UI/UX Designer & Former BINUS FL",
] as const;

interface HeroSectionProps {
  soundEnabled: boolean;
}

export function HeroSection({ soundEnabled }: HeroSectionProps) {
  const { profile, resume } = portfolioData;
  const sectionRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const [roleIdx, setRoleIdx] = useState(0);
  const [typedText, setTypedText] = useState<string>(HERO_ROLES[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const fullRole = HERO_ROLES[roleIdx];
    let delay = isDeleting ? 28 : 52;

    if (!isDeleting && typedText === fullRole) {
      delay = 1900;
    } else if (isDeleting && typedText === "") {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && typedText === fullRole) {
        setIsDeleting(true);
      } else if (isDeleting && typedText === "") {
        setIsDeleting(false);
        setRoleIdx((prev) => (prev + 1) % HERO_ROLES.length);
      } else if (isDeleting) {
        setTypedText(fullRole.slice(0, Math.max(0, typedText.length - 1)));
      } else {
        setTypedText(fullRole.slice(0, typedText.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [roleIdx, typedText, isDeleting, shouldReduceMotion]);

  const displayRole = shouldReduceMotion
    ? "Full-Stack Web • Mobile • 3D Interactive • UI/UX"
    : typedText;

  useGSAP(
    () => {
      if (
        shouldReduceMotion ||
        typeof window === "undefined" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        document.querySelector("[data-app-root]")?.classList.contains("reduce-motion")
      ) {
        return;
      }

      gsap.from("[data-hero-stat]", {
        y: 12,
        opacity: 0,
        duration: 0.36,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from("[data-hero-cta]", {
        y: 10,
        opacity: 0,
        duration: 0.32,
        stagger: 0.05,
        delay: 0.14,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.to("[data-hero-grid]", {
        y: 44,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.4,
        },
      });
    },
    { scope: sectionRef, dependencies: [shouldReduceMotion], revertOnUpdate: true }
  );

  return (
    <section
      ref={sectionRef}
      className="relative py-14 md:py-22 border-b border-[var(--border-brass)] overflow-hidden torch-radial"
    >
      {/* Carved Stone Grid Backdrop */}
      <div
        data-hero-grid
        className="absolute -inset-y-12 inset-x-0 dungeon-grid-bg opacity-65 pointer-events-none"
      />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-brass)] px-3.5 py-1.5">
              <DungeonFlameIcon size={14} className="text-[var(--accent-ember)]" />
              <span className="font-mono text-[11px] font-semibold text-[var(--accent-gold)] tracking-wider uppercase">
                Active Quest &bull; Seeking 2026 Tech Internships
              </span>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-xs tracking-widest text-[var(--accent-arcane)] uppercase font-semibold">
                Full-Stack Web &bull; Mobile &bull; 3D Interactive &bull; UI/UX
              </p>
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-[var(--text-primary)] tracking-tight leading-[1.06]">
                {profile.fullName}
              </h1>
              <p className="font-mono text-sm sm:text-base text-[var(--accent-gold)] font-medium">
                {profile.title} &mdash; Former Freshman Leader (FL) &amp; Partner (FP)
              </p>

              {/* Arcane Role Terminal Line */}
              <div className="flex flex-col items-start sm:flex-row sm:items-center gap-2 pt-1.5">
                <span className="font-mono text-xs font-bold text-[var(--accent-ember)] shrink-0">
                  &gt; class --focus
                </span>
                <span className="inline-flex items-center h-9 sm:h-10 max-w-full bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-brass)] rounded-md px-3 font-mono text-sm sm:text-base whitespace-nowrap overflow-hidden">
                  <span>&#8203;{displayRole}</span>
                  <span
                    aria-hidden="true"
                    className={`arcane-cursor inline-block shrink-0 w-2 h-4 bg-[var(--accent-arcane)] ${
                      displayRole ? "ml-2" : "ml-0"
                    }`}
                  />
                </span>
              </div>
            </div>

            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-xl">
              {profile.tagline}
            </p>

            {/* Key Stat Tiles */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1 max-w-2xl">
              <div data-hero-stat className="dungeon-card rounded-lg px-3 py-2.5">
                <p className="font-mono text-[10px] text-[var(--text-muted)]">UNIVERSITY</p>
                <p className="font-bold text-xs text-[var(--text-primary)] mt-1">BINUS University</p>
              </div>
              <div data-hero-stat className="dungeon-card rounded-lg px-3 py-2.5">
                <p className="font-mono text-[10px] text-[var(--text-muted)]">LEADERSHIP</p>
                <p className="font-bold text-xs text-[var(--accent-gold)] mt-1">FL &amp; FP (FYP)</p>
              </div>
              <div data-hero-stat className="dungeon-card rounded-lg px-3 py-2.5">
                <p className="font-mono text-[10px] text-[var(--text-muted)]">CORE STACK</p>
                <p className="font-bold text-xs text-[var(--text-primary)] mt-1">React · Kotlin · Laravel</p>
              </div>
              <div data-hero-stat className="dungeon-card rounded-lg px-3 py-2.5">
                <p className="font-mono text-[10px] text-[var(--text-muted)]">GPA</p>
                <p className="font-bold text-xs text-[var(--accent-arcane)] mt-1">{profile.gpa}</p>
              </div>
            </div>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                data-hero-cta
                href="#projects"
                onClick={() => soundEnabled && retroSound.playSelect()}
                className="dungeon-btn rounded-lg px-5 py-3 bg-[var(--accent-ember)] hover:bg-[var(--accent-ember-hover)] text-white font-mono text-xs font-bold tracking-wider inline-flex items-center gap-2"
              >
                <span>EXPLORE QUESTS</span>
                <DungeonArrowRightIcon size={15} />
              </a>

              <a
                data-hero-cta
                href={profile.resumeUrl}
                download={resume.fileName}
                onClick={() => soundEnabled && retroSound.playCoin()}
                className="dungeon-btn rounded-lg px-4 py-3 bg-[var(--accent-gold)] hover:opacity-90 text-[#0e0c0a] font-mono text-xs font-bold tracking-wider inline-flex items-center gap-2"
                title="Download Edward Daniel's Curriculum Vitae (PDF)"
              >
                <DungeonDownloadIcon size={15} />
                <span>DOWNLOAD CV</span>
              </a>

              <a
                data-hero-cta
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundEnabled && retroSound.playLaser()}
                className="dungeon-btn rounded-lg px-4 py-3 bg-[var(--bg-elevated)] text-[var(--text-primary)] font-mono text-xs font-semibold tracking-wider inline-flex items-center gap-2"
              >
                <span>LinkedIn</span>
                <DungeonExternalIcon size={13} />
              </a>

              <a
                data-hero-cta
                href={profile.socials.githubRepos}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundEnabled && retroSound.playLaser()}
                className="dungeon-btn rounded-lg px-4 py-3 bg-[var(--bg-elevated)] text-[var(--text-primary)] font-mono text-xs font-semibold tracking-wider inline-flex items-center gap-2"
              >
                <span>GitHub</span>
                <DungeonExternalIcon size={13} />
              </a>
            </div>
          </div>

          {/* Right Column: Character Sheet */}
          <div className="lg:col-span-5 flex justify-center">
            <PlayerCard soundEnabled={soundEnabled} />
          </div>
        </div>
      </div>
    </section>
  );
}

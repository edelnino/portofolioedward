"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import { MotionConfig } from "motion/react";
import { HeaderNav } from "@/components/HeaderNav";
import { HeroSection } from "@/components/HeroSection";
import { TechMarquee } from "@/components/TechMarquee";
import { AboutSection } from "@/components/AboutSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsInventory } from "@/components/SkillsInventory";
import { TimelineSection } from "@/components/TimelineSection";
import { CertificatesSection } from "@/components/CertificatesSection";
import { ResumeSection } from "@/components/ResumeSection";
import { ContactTerminal } from "@/components/ContactTerminal";
import { Footer } from "@/components/Footer";
import { ScrollRevealObserver } from "@/components/ScrollRevealObserver";
import { retroSound } from "@/lib/audio";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

const getReducedMotion = () => window.matchMedia(REDUCED_MOTION_QUERY).matches;
const getServerReducedMotion = () => false;

export default function Home() {
  const [theme, setTheme] = useState<"obsidian" | "vellum">("obsidian");
  const [soundEnabled, setSoundEnabled] = useState(true);

  const systemReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getServerReducedMotion
  );
  const [motionOverride, setMotionOverride] = useState<boolean | null>(null);
  const [lastSystemReducedMotion, setLastSystemReducedMotion] = useState(systemReducedMotion);
  if (lastSystemReducedMotion !== systemReducedMotion) {
    setLastSystemReducedMotion(systemReducedMotion);
    setMotionOverride(null);
  }
  const reducedMotion = motionOverride ?? systemReducedMotion;

  const setReducedMotion = (next: boolean | ((prev: boolean) => boolean)) => {
    setMotionOverride(typeof next === "function" ? next(reducedMotion) : next);
  };

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "obsidian" ? "vellum" : "obsidian"));
  };

  useEffect(() => {
    if (!soundEnabled) return;

    const handleFirstGesture = () => {
      retroSound.unlock();
      document.removeEventListener("pointerdown", handleFirstGesture, { capture: true });
      document.removeEventListener("keydown", handleFirstGesture, { capture: true });
    };

    const handleGlobalClick = (e: MouseEvent) => {
      retroSound.unlock();
      const target = (e.target as HTMLElement)?.closest(
        "button, a, input[type='button'], [role='button'], [role='tab'], .dungeon-btn"
      );
      if (!target) return;
      if (target.getAttribute("data-sfx") === "none") return;
      retroSound.playSelect();
    };

    document.addEventListener("pointerdown", handleFirstGesture, { capture: true, passive: true });
    document.addEventListener("keydown", handleFirstGesture, { capture: true, passive: true });
    document.addEventListener("click", handleGlobalClick, { capture: true });
    return () => {
      document.removeEventListener("pointerdown", handleFirstGesture, { capture: true });
      document.removeEventListener("keydown", handleFirstGesture, { capture: true });
      document.removeEventListener("click", handleGlobalClick, { capture: true });
    };
  }, [soundEnabled]);

  return (
    <MotionConfig reducedMotion={reducedMotion ? "always" : "user"}>
      <div
        data-app-root
        className={`min-h-screen flex flex-col relative selection:bg-[var(--accent-ember)] selection:text-white ${
          reducedMotion ? "reduce-motion" : ""
        }`}
      >
        <ScrollRevealObserver />

        <HeaderNav
          theme={theme}
          toggleTheme={toggleTheme}
          soundEnabled={soundEnabled}
          setSoundEnabled={setSoundEnabled}
          reducedMotion={reducedMotion}
          setReducedMotion={setReducedMotion}
        />

        <main className="flex-1">
          <HeroSection soundEnabled={soundEnabled} />

          <TechMarquee />

          <AboutSection soundEnabled={soundEnabled} />

          <ProjectsSection soundEnabled={soundEnabled} />

          <SkillsInventory soundEnabled={soundEnabled} />

          <TimelineSection soundEnabled={soundEnabled} />

          <CertificatesSection soundEnabled={soundEnabled} />

          <ResumeSection soundEnabled={soundEnabled} />

          <ContactTerminal soundEnabled={soundEnabled} />
        </main>

        <Footer soundEnabled={soundEnabled} />
      </div>
    </MotionConfig>
  );
}

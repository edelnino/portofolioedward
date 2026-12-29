"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { retroSound } from "@/lib/audio";
import { DungeonD20Icon } from "./DungeonIcons";

interface HeaderNavProps {
  theme: "obsidian" | "vellum";
  toggleTheme: () => void;
  soundEnabled: boolean;
  setSoundEnabled: (v: boolean | ((prev: boolean) => boolean)) => void;
  reducedMotion: boolean;
  setReducedMotion: (v: boolean | ((prev: boolean) => boolean)) => void;
}

const NAV_ITEMS = [
  { label: "Sanctuary", href: "#about" },
  { label: "Quests", href: "#projects" },
  { label: "Armory", href: "#skills" },
  { label: "Chronicle", href: "#experience" },
  { label: "Seals", href: "#certificates" },
  { label: "Scroll", href: "#resume" },
  { label: "Guild Hall", href: "#contact" },
] as const;

export function HeaderNav({
  theme,
  toggleTheme,
  soundEnabled,
  setSoundEnabled,
  reducedMotion,
  setReducedMotion,
}: HeaderNavProps) {
  const [activeHref, setActiveHref] = useState<string>("");

  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.href.slice(1));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0 || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-32% 0px -56% 0px", threshold: 0 }
    );

    elements.forEach((el) => io.observe(el));

    const onScrollTop = () => {
      if (window.scrollY < 160) {
        setActiveHref("");
      }
    };
    window.addEventListener("scroll", onScrollTop, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScrollTop);
    };
  }, []);

  const toggleSound = () => {
    const next = !soundEnabled;
    if (next) {
      retroSound.setEnabled(true);
      retroSound.playPowerUp();
      setSoundEnabled(true);
    } else {
      retroSound.playPowerDown();
      setTimeout(() => {
        retroSound.setEnabled(false);
        setSoundEnabled(false);
      }, 160);
    }
  };

  return (
    <header className="relative sm:sticky top-0 z-40 bg-[var(--bg-primary)]/92 backdrop-blur-md border-b border-[var(--border-brass)] px-3 sm:px-5 py-2.5">
      <div className="max-w-7xl mx-auto flex flex-wrap lg:flex-nowrap items-center justify-between gap-x-3 gap-y-2">
        {/* Brand */}
        <div className="order-1 flex items-center gap-2.5 shrink-0">
          <a
            href="#"
            onClick={() => soundEnabled && retroSound.playSelect()}
            className="flex items-center gap-2.5 group"
          >
            <span className="w-8 h-8 rounded-md bg-[var(--bg-elevated)] border border-[var(--border-gold)] flex items-center justify-center text-[var(--accent-gold)] group-hover:text-[var(--accent-ember)] transition-colors">
              <DungeonD20Icon size={17} />
            </span>
            <div className="leading-tight">
              <span className="font-display text-sm font-bold tracking-wider text-[var(--text-primary)] group-hover:text-[var(--accent-gold)] transition-colors block whitespace-nowrap">
                EDWARD DANIEL
              </span>
              <span className="font-mono text-[9px] tracking-widest text-[var(--accent-arcane)] uppercase block">
                SWE &bull; BINUS CS
              </span>
            </div>
          </a>
        </div>

        {/* Navigation */}
        <nav
          aria-label="Main Navigation"
          className="order-3 lg:order-2 w-full lg:w-auto flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full py-0.5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                onClick={() => {
                  if (soundEnabled) retroSound.playSelect();
                  setActiveHref(item.href);
                }}
                className={`relative rounded-md px-2.5 py-1.5 font-mono text-[11px] font-semibold tracking-wide whitespace-nowrap shrink-0 overflow-hidden transition-colors ${
                  isActive
                    ? "text-[#0e0c0a]"
                    : "text-[var(--text-secondary)] hover:text-[var(--accent-gold)] hover:bg-[var(--bg-elevated)]"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="dungeon-nav-pill"
                    transition={{ type: "spring", duration: 0.32, bounce: 0.14 }}
                    className="absolute inset-0 bg-[var(--accent-gold)] rounded-md"
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="order-2 lg:order-3 flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => {
              if (soundEnabled) retroSound.playToggle(theme === "obsidian");
              toggleTheme();
            }}
            title={`Switch to ${theme === "obsidian" ? "Illuminated Vellum (Light)" : "Obsidian Dungeon (Dark)"}`}
            aria-label="Toggle Theme Mode"
            className="dungeon-btn rounded-md px-2.5 py-1.5 font-mono text-[10px] font-semibold bg-[var(--bg-elevated)] text-[var(--accent-gold)]"
          >
            {theme === "obsidian" ? "OBSIDIAN" : "VELLUM"}
          </button>

          <button
            type="button"
            suppressHydrationWarning
            onClick={toggleSound}
            title={`Sound Effects: ${soundEnabled ? "ON" : "OFF"}`}
            aria-label="Toggle Sound Effects"
            aria-pressed={soundEnabled}
            className={`dungeon-btn rounded-md px-2.5 py-1.5 font-mono text-[10px] font-semibold ${
              soundEnabled
                ? "bg-[var(--accent-arcane)]/15 text-[var(--accent-arcane)] border-[var(--accent-arcane)]/50"
                : "bg-[var(--bg-surface)] text-[var(--text-muted)]"
            }`}
          >
            SFX:{soundEnabled ? "ON" : "OFF"}
          </button>

          <button
            type="button"
            suppressHydrationWarning
            onClick={() => {
              if (soundEnabled) retroSound.playToggle(!reducedMotion);
              setReducedMotion((p) => !p);
            }}
            title={`Animations: ${reducedMotion ? "OFF" : "ON"}`}
            aria-label="Toggle Motion Animations"
            aria-pressed={!reducedMotion}
            className={`dungeon-btn rounded-md px-2.5 py-1.5 font-mono text-[10px] font-semibold ${
              !reducedMotion
                ? "bg-[var(--accent-ember)]/15 text-[var(--accent-ember)] border-[var(--accent-ember)]/50"
                : "bg-[var(--bg-surface)] text-[var(--text-muted)]"
            }`}
          >
            ANIM:{reducedMotion ? "OFF" : "ON"}
          </button>
        </div>
      </div>

      {/* Brass Scroll Progress Bar */}
      <div aria-hidden="true" className="xp-bar absolute inset-x-0 -bottom-[1px] h-[2px] bg-gradient-to-r from-[var(--accent-ember)] via-[var(--accent-gold)] to-[var(--accent-arcane)]" />
    </header>
  );
}

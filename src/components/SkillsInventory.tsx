"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { portfolioData } from "@/data/portfolio";
import { retroSound } from "@/lib/audio";
import { TechIconBadge } from "./TechIcons";
import { DungeonArrowRightIcon } from "./DungeonIcons";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface SkillUsageDetail {
  usage: string;
  projects: string[];
}

const SKILL_USAGE_MAP: Record<string, SkillUsageDetail> = {
  react: {
    usage: "Component architecture, React 19 hooks, Next.js App Router, and interactive UI state.",
    projects: ["Website Rolleum", "Portfolio V2", "Sinar Abadi"],
  },
  ts: {
    usage: "Type-safe frontend state, data modeling, and modern ES6+ JavaScript engineering.",
    projects: ["Website Rolleum", "Portfolio V2", "CanopyMembrane"],
  },
  tailwind: {
    usage: "Design tokens, dual-theme systems (Obsidian/Vellum), Blade styling, and Motion transitions.",
    projects: ["Website Rolleum", "DeBouquets", "Portfolio V2"],
  },
  nextjs: {
    usage: "Static & SSR web portals, responsive semantic layouts, and Vercel cloud deployments.",
    projects: ["Portfolio V2", "Website Rolleum", "CanopyMembrane"],
  },
  vite: {
    usage: "Fast bundler setup, asset pipeline optimization, and TypeScript builds.",
    projects: ["Website Rolleum", "DeBouquets"],
  },
  kotlin: {
    usage: "Adaptive Android phone & two-pane tablet UI with Jetpack Compose, Material 3, and MVVM.",
    projects: ["D&D Companion"],
  },
  threejs: {
    usage: "Interactive 3D D20 Relic stages (@react-three/fiber) and Three.js WebView scenes.",
    projects: ["Website Rolleum", "D&D Companion"],
  },
  androidstudio: {
    usage: "Mobile application architecture, MVVM StateFlow, and cross-device layout testing.",
    projects: ["D&D Companion", "Sinar Abadi Mobile"],
  },
  cloud: {
    usage: "Figma interactive mobile prototyping, design systems, and user journey mapping.",
    projects: ["Takarasa", "Website Rolleum"],
  },
  laravel: {
    usage: "Multi-role MVC web apps (Customer/Admin/Owner), Eloquent ORM, and Blade templates.",
    projects: ["DeBouquets", "Sinar Abadi"],
  },
  supabase: {
    usage: "PostgreSQL backends with Row Level Security (RLS), SECURITY DEFINER RPCs, and Realtime sync.",
    projects: ["D&D Companion", "CanopyMembrane"],
  },
  go: {
    usage: "Systems programming fundamentals, backend logic, and algorithmic problem solving in C/C++ & Go.",
    projects: ["Academic Systems & Algorithms"],
  },
  mysql: {
    usage: "Relational schema design, migrations, and financial/order transaction integrity.",
    projects: ["DeBouquets", "Sinar Abadi"],
  },
  api: {
    usage: "RESTful API contracts, multi-courier shipping integration, and Laravel Reverb WebSockets.",
    projects: ["Sinar Abadi", "DeBouquets", "D&D Companion"],
  },
  git: {
    usage: "Feature branching, pull requests, and collaborative multi-contributor Git workflows.",
    projects: ["Website Rolleum", "D&D Companion", "DeBouquets", "Sinar Abadi"],
  },
  postman: {
    usage: "REST endpoint verification, payload debugging, and API contract testing.",
    projects: ["DeBouquets", "Sinar Abadi"],
  },
  node: {
    usage: "Modern JavaScript package tooling, build pipelines, and local dev environments.",
    projects: ["Website Rolleum", "Portfolio V2"],
  },
};

interface SkillsInventoryProps {
  soundEnabled: boolean;
}

export function SkillsInventory({ soundEnabled }: SkillsInventoryProps) {
  const { skills } = portfolioData;
  const sectionRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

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

      const categories = gsap.utils.toArray<HTMLElement>("[data-skill-category]");
      categories.forEach((cat) => {
        const chips = cat.querySelectorAll<HTMLElement>("[data-skill-chip]");
        if (!chips.length) return;
        gsap.from(chips, {
          y: 12,
          opacity: 0,
          duration: 0.3,
          stagger: 0.04,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: cat,
            start: "top 86%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef, dependencies: [shouldReduceMotion], revertOnUpdate: true }
  );

  const handleToggleSkill = (uniqueKey: string) => {
    const next = selectedKey === uniqueKey ? null : uniqueKey;
    if (soundEnabled) retroSound.playToggle(next !== null);
    setSelectedKey(next);
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      data-reveal
      className="relative py-16 md:py-20 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
    >
      <div className="max-w-6xl mx-auto px-4">
        <div
          data-reveal-item={0}
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 mb-10 pb-4 border-b border-[var(--border-brass)]"
        >
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-gold)] inline-block" />
              <span className="font-mono text-[11px] font-semibold tracking-widest text-[var(--accent-gold)] uppercase">
                03 // The Armory
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              TECH STACK &amp; TOOLS
            </h2>
          </div>

          <div className="sm:text-right">
            <p className="font-mono text-xs text-[var(--text-muted)] max-w-md">
              Languages, frameworks, databases, and engineering tools equipped for production builds.
            </p>
            <p className="font-mono text-[10px] font-bold text-[var(--accent-ember)] mt-1.5 tracking-wider">
              CLICK ANY ITEM TO INSPECT PROJECT USAGE
            </p>
          </div>
        </div>

        <div data-reveal className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((category, idx) => (
            <div
              key={category.name}
              data-reveal-item={idx}
              data-skill-category
              className="dungeon-card rounded-xl p-5 sm:p-6 flex flex-col justify-between"
            >
              <div>
                <div className="border-b border-[var(--border-subtle)] pb-3 mb-4 flex items-end justify-between gap-2">
                  <div>
                    <span className="font-mono text-[10px] font-bold text-[var(--accent-ember)] tracking-widest block">
                      RACK 0{idx + 1}
                    </span>
                    <h3 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)] mt-0.5">
                      {category.name}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] font-semibold text-[var(--text-muted)]">
                    {category.slot}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {category.items.map((item, itemIdx) => {
                    const uniqueKey = `${category.slot}-${item.iconKey}-${itemIdx}`;
                    const isSelected = selectedKey === uniqueKey;
                    const detail = SKILL_USAGE_MAP[item.iconKey];

                    return (
                      <div
                        key={item.name}
                        data-skill-chip
                        className={`rounded-lg border transition-colors duration-150 ${
                          isSelected
                            ? "bg-[var(--bg-elevated)] border-[var(--accent-gold)]"
                            : "bg-[var(--bg-primary)]/50 border-[var(--border-subtle)] hover:border-[var(--border-brass)]"
                        }`}
                      >
                        <button
                          type="button"
                          suppressHydrationWarning
                          aria-expanded={isSelected}
                          onMouseEnter={() =>
                            soundEnabled && retroSound.playBlip(360, "triangle", 0.02, 0.03)
                          }
                          onClick={() => handleToggleSkill(uniqueKey)}
                          className="w-full px-3 py-2.5 flex items-center justify-between gap-3 text-left cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <TechIconBadge iconKey={item.iconKey} size="md" />
                            <span className="font-semibold text-xs sm:text-[13px] text-[var(--text-primary)] leading-snug">
                              {item.name}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <span className="font-mono text-[10px] text-[var(--text-muted)] bg-[var(--bg-elevated)] px-2 py-0.5 rounded border border-[var(--border-subtle)]">
                              {item.tag}
                            </span>
                            <span
                              aria-hidden="true"
                              className={`font-mono text-xs font-bold w-4 text-center ${
                                isSelected ? "text-[var(--accent-ember)]" : "text-[var(--text-muted)]"
                              }`}
                            >
                              {isSelected ? "−" : "+"}
                            </span>
                          </div>
                        </button>

                        <AnimatePresence initial={false}>
                          {isSelected && detail ? (
                            <motion.div
                              key={`${uniqueKey}-detail`}
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="px-3 pb-3 pt-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 space-y-2 rounded-b-lg">
                                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                                  {detail.usage}
                                </p>
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    <span className="font-mono text-[10px] text-[var(--text-muted)]">
                                      USED IN:
                                    </span>
                                    {detail.projects.map((proj) => (
                                      <span
                                        key={proj}
                                        className="font-mono text-[10px] font-semibold bg-[var(--bg-surface)] text-[var(--accent-gold)] border border-[var(--border-subtle)] rounded px-1.5 py-0.5"
                                      >
                                        {proj}
                                      </span>
                                    ))}
                                  </div>
                                  <a
                                    href="#projects"
                                    onClick={() => soundEnabled && retroSound.playSelect()}
                                    className="font-mono text-[10px] font-bold text-[var(--accent-arcane)] hover:underline inline-flex items-center gap-1"
                                  >
                                    <span>QUESTS</span>
                                    <DungeonArrowRightIcon size={11} />
                                  </a>
                                </div>
                              </div>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 pt-2.5 border-t border-[var(--border-subtle)] flex justify-between text-[10px] font-mono text-[var(--text-muted)]">
                <span>{category.items.length} EQUIPPED</span>
                <span className="text-[var(--accent-arcane)] font-semibold">READY</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

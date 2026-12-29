"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "motion/react";
import { portfolioData } from "@/data/portfolio";
import { retroSound } from "@/lib/audio";
import { DungeonCheckIcon, DungeonFlameIcon } from "./DungeonIcons";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface TimelineSectionProps {
  soundEnabled?: boolean;
}

interface RailMetrics {
  firstY: number;
  lastY: number;
  nodeYs: number[];
}

export function TimelineSection({ soundEnabled }: TimelineSectionProps) {
  const { timeline } = portfolioData;
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const sectionRef = useRef<HTMLElement | null>(null);
  const spineRef = useRef<HTMLDivElement | null>(null);
  const railFillRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const manualLockRef = useRef(false);
  const lockTimerRef = useRef<number>(0);

  const [metrics, setMetrics] = useState<RailMetrics>({
    firstY: 24,
    lastY: 400,
    nodeYs: [],
  });

  useEffect(() => {
    const container = spineRef.current;
    if (!container) return;

    const measure = () => {
      const containerRect = container.getBoundingClientRect();
      if (containerRect.height === 0) return;

      const ys = timeline.map((_, i) => {
        const el = nodeRefs.current[i];
        if (!el) return 24 + i * 140;
        const r = el.getBoundingClientRect();
        return r.top - containerRect.top + r.height / 2;
      });

      if (ys.length > 0) {
        setMetrics({
          firstY: ys[0],
          lastY: ys[ys.length - 1],
          nodeYs: ys,
        });
      }
      ScrollTrigger.refresh();
    };

    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(container);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      if (lockTimerRef.current !== 0) window.clearTimeout(lockTimerRef.current);
    };
  }, [timeline]);

  const totalSpan = Math.max(1, metrics.lastY - metrics.firstY);
  const activeY = metrics.nodeYs[activeIndex] ?? metrics.firstY;

  useGSAP(
    () => {
      const spine = spineRef.current;
      const railFill = railFillRef.current;
      if (!spine || !railFill) return;

      gsap.set(railFill, { scaleY: 0, transformOrigin: "top center" });

      const setRailScale = shouldReduceMotion
        ? (val: number) => gsap.set(railFill, { scaleY: val })
        : gsap.quickTo(railFill, "scaleY", { duration: 0.16, ease: "power2.out" });

      const syncWithScroll = () => {
        if (manualLockRef.current) return;

        const firstNode = nodeRefs.current[0];
        const lastNode = nodeRefs.current[timeline.length - 1];
        if (!firstNode || !lastNode) return;

        const readingLineY = window.innerHeight * 0.55;
        const firstRect = firstNode.getBoundingClientRect();
        const lastRect = lastNode.getBoundingClientRect();
        const firstCenterY = firstRect.top + firstRect.height / 2;
        const lastCenterY = lastRect.top + lastRect.height / 2;

        const spanY = Math.max(1, lastCenterY - firstCenterY);
        const liveProgress = Math.min(1, Math.max(0, (readingLineY - firstCenterY) / spanY));
        setRailScale(liveProgress);

        let nextActive = 0;
        for (let i = 0; i < timeline.length; i++) {
          const el = nodeRefs.current[i];
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.top + rect.height / 2 <= readingLineY) {
            nextActive = i;
          }
        }
        setActiveIndex((prev) => (prev !== nextActive ? nextActive : prev));
      };

      ScrollTrigger.create({
        trigger: spine,
        start: "top bottom",
        end: "bottom top",
        onUpdate: syncWithScroll,
        onRefresh: syncWithScroll,
      });

      syncWithScroll();

      if (
        shouldReduceMotion ||
        typeof window === "undefined" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        document.querySelector("[data-app-root]")?.classList.contains("reduce-motion")
      ) {
        return;
      }

      const cards = gsap.utils.toArray<HTMLElement>("[data-timeline-card]");
      cards.forEach((card) => {
        gsap.from(card, {
          x: -14,
          opacity: 0,
          duration: 0.36,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef, dependencies: [shouldReduceMotion, timeline.length], revertOnUpdate: true }
  );

  const syncRailToStage = (ratio: number) => {
    const railFill = railFillRef.current;
    if (!railFill) return;
    if (shouldReduceMotion) {
      gsap.set(railFill, { scaleY: ratio });
    } else {
      gsap.to(railFill, {
        scaleY: ratio,
        duration: 0.3,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
  };

  const selectStage = (index: number, scrollIntoView = false) => {
    if (soundEnabled) retroSound.playSelect();
    manualLockRef.current = true;
    if (lockTimerRef.current !== 0) window.clearTimeout(lockTimerRef.current);
    lockTimerRef.current = window.setTimeout(() => {
      manualLockRef.current = false;
      lockTimerRef.current = 0;
    }, 900);
    setActiveIndex(index);

    const targetY = metrics.nodeYs[index] ?? metrics.firstY;
    const targetRatio = Math.min(1, Math.max(0, (targetY - metrics.firstY) / totalSpan));
    syncRailToStage(targetRatio);

    if (scrollIntoView) {
      const el = nodeRefs.current[index];
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section ref={sectionRef} id="experience" data-reveal className="relative py-16 md:py-20 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
      <div className="max-w-4xl mx-auto px-4">
        <div
          data-reveal-item={0}
          className="mb-10 pb-4 border-b border-[var(--border-brass)] flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-ember)] inline-block" />
              <span className="font-mono text-[11px] font-semibold tracking-widest text-[var(--accent-gold)] uppercase">
                04 // The Chronicle
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              ACADEMIC &amp; PROJECT TIMELINE
            </h2>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 bg-[var(--bg-elevated)] border border-[var(--border-brass)] rounded-lg px-3.5 py-2">
            <DungeonFlameIcon size={16} className="text-[var(--accent-ember)]" />
            <div className="flex flex-col items-end gap-1">
              <span className="font-mono text-[10px] font-semibold text-[var(--text-muted)]">
                CHAPTER 0{activeIndex + 1} / 0{timeline.length}
              </span>
              <div className="flex items-center gap-1" role="tablist" aria-label="Jump to timeline stage">
                {timeline.map((item, i) => {
                  const isActive = i === activeIndex;
                  const isCleared = i < activeIndex;
                  return (
                    <button
                      key={item.period}
                      type="button"
                      suppressHydrationWarning
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => selectStage(i, true)}
                      className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded border cursor-pointer transition-colors ${
                        isActive
                          ? "bg-[var(--accent-gold)] text-[#0e0c0a] border-[var(--accent-gold)]"
                          : isCleared
                          ? "bg-[var(--accent-ember)] text-white border-[var(--accent-ember)]"
                          : "bg-[var(--bg-surface)] text-[var(--text-muted)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      0{i + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div ref={spineRef} className="relative space-y-6">
          <div
            aria-hidden="true"
            style={{ top: `${metrics.firstY}px`, height: `${totalSpan}px` }}
            className="absolute left-4 sm:left-6 -translate-x-1/2 w-[3px] bg-[var(--border-subtle)] rounded-full pointer-events-none"
          />

          <div
            ref={railFillRef}
            aria-hidden="true"
            style={{
              top: `${metrics.firstY}px`,
              height: `${totalSpan}px`,
              transformOrigin: "top center",
            }}
            className="absolute left-4 sm:left-6 -translate-x-1/2 w-[3px] bg-gradient-to-b from-[var(--accent-ember)] to-[var(--accent-gold)] rounded-full pointer-events-none"
          />

          <div
            aria-hidden="true"
            style={{
              transform: `translate3d(0, ${activeY}px, 0) translateY(-50%)`,
            }}
            className="absolute left-0 sm:left-1 top-0 z-20 pointer-events-none hidden sm:flex items-center transition-transform duration-300"
          >
            <span className="font-mono text-xs text-[var(--accent-gold)]">▸</span>
          </div>

          {timeline.map((item, index) => {
            const isActive = index === activeIndex;
            const isCompleted = index < activeIndex;

            return (
              <div
                key={index}
                data-timeline-card
                className="relative z-10 pl-11 sm:pl-16 group"
              >
                <button
                  ref={(el) => {
                    nodeRefs.current[index] = el;
                  }}
                  type="button"
                  suppressHydrationWarning
                  aria-label={`Select chronicle stage ${index + 1}: ${item.role}`}
                  onClick={() => selectStage(index)}
                  className={`absolute left-4 sm:left-6 top-6 -translate-x-1/2 -translate-y-1/2 w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 flex items-center justify-center cursor-pointer transition-all ${
                    isActive
                      ? "bg-[var(--accent-gold)] border-[var(--bg-primary)] scale-110 shadow-[0_0_12px_rgba(212,168,83,0.6)]"
                      : isCompleted
                      ? "bg-[var(--accent-ember)] border-[var(--accent-ember)] text-white"
                      : "bg-[var(--bg-elevated)] border-[var(--border-brass)]"
                  }`}
                >
                  {isCompleted ? (
                    <DungeonCheckIcon size={11} />
                  ) : isActive ? (
                    <span className="w-2 h-2 rounded-full bg-[#0e0c0a] block" />
                  ) : (
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-muted)] block" />
                  )}
                </button>

                <div
                  onClick={() => selectStage(index)}
                  className={`dungeon-card dungeon-card-interactive rounded-xl p-5 sm:p-6 cursor-pointer ${
                    isActive
                      ? "border-[var(--accent-gold)] border-l-4 border-l-[var(--accent-ember)]"
                      : ""
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5 mb-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`font-mono text-[10px] font-bold px-2.5 py-0.5 rounded ${
                          isActive
                            ? "bg-[var(--accent-ember)] text-white"
                            : "bg-[var(--bg-elevated)] text-[var(--accent-gold)] border border-[var(--border-subtle)]"
                        }`}
                      >
                        {item.period}
                      </span>
                      <span className="font-mono text-[10px] font-semibold text-[var(--text-muted)]">
                        CHAPTER 0{index + 1}
                      </span>
                    </div>

                    <span
                      className={`font-mono text-[10px] font-semibold px-2 py-0.5 rounded border ${
                        item.type === "Education"
                          ? "bg-[var(--accent-arcane)]/10 text-[var(--accent-arcane)] border-[var(--accent-arcane)]/40"
                          : item.type === "Milestone"
                          ? "bg-[var(--accent-emerald)]/10 text-[var(--accent-emerald)] border-[var(--accent-emerald)]/40"
                          : "bg-[var(--accent-ember)]/10 text-[var(--accent-ember)] border-[var(--accent-ember)]/40"
                      }`}
                    >
                      {item.type}
                    </span>
                  </div>

                  <h3 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)]">
                    {item.role}
                  </h3>
                  <p className="font-mono text-xs font-semibold text-[var(--accent-gold)] mt-0.5 mb-2.5">
                    {item.organization}
                  </p>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

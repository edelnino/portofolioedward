"use client";

import { useState, type PointerEvent } from "react";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { portfolioData } from "@/data/portfolio";
import { retroSound } from "@/lib/audio";
import { DungeonScrollIcon, DungeonShieldIcon } from "./DungeonIcons";

interface PlayerCardProps {
  soundEnabled: boolean;
}

export function PlayerCard({ soundEnabled }: PlayerCardProps) {
  const { profile, resume } = portfolioData;
  const [monochrome, setMonochrome] = useState(false);
  const [imgError, setImgError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawGlareX = useMotionValue(50);
  const rawGlareY = useMotionValue(50);
  const rawGlareOpacity = useMotionValue(0);

  const springConfig = { stiffness: 210, damping: 20 };
  const rotateX = useSpring(rawRotateX, springConfig);
  const rotateY = useSpring(rawRotateY, springConfig);
  const glareX = useSpring(rawGlareX, springConfig);
  const glareY = useSpring(rawGlareY, springConfig);
  const glareOpacity = useSpring(rawGlareOpacity, { stiffness: 260, damping: 28 });

  const photoX = useTransform(rotateY, [-6, 6], [4, -4]);
  const photoY = useTransform(rotateX, [-6, 6], [-4, 4]);

  const glareBackground = useMotionTemplate`radial-gradient(280px circle at ${glareX}% ${glareY}%, rgba(212, 168, 83, 0.24), rgba(224, 109, 43, 0.08) 45%, transparent 72%)`;

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    rawRotateX.set(-(ny - 0.5) * 10);
    rawRotateY.set((nx - 0.5) * 10);
    rawGlareX.set(nx * 100);
    rawGlareY.set(ny * 100);
    rawGlareOpacity.set(1);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawGlareX.set(50);
    rawGlareY.set(50);
    rawGlareOpacity.set(0);
  };

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        shouldReduceMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 950,
              transformStyle: "preserve-3d",
            }
      }
      className="w-full max-w-sm mx-auto dungeon-panel rounded-xl p-4 sm:p-5 relative overflow-hidden"
    >
      {!shouldReduceMotion ? (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30"
          style={{
            background: glareBackground,
            opacity: glareOpacity,
          }}
        />
      ) : null}

      {/* Top Crest Strip */}
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5 mb-3.5">
        <span className="font-mono text-[10px] tracking-widest text-[var(--accent-gold)] uppercase inline-flex items-center gap-1.5 font-semibold">
          <DungeonShieldIcon size={13} />
          CHARACTER SHEET
        </span>
        <span className="font-mono text-[10px] font-bold text-[var(--accent-arcane)] bg-[var(--accent-arcane)]/10 border border-[var(--accent-arcane)]/40 rounded px-2 py-0.5">
          {profile.level}
        </span>
      </div>

      {/* Portrait Frame */}
      <div className="relative mb-4">
        <div className="relative aspect-[4/4.2] w-full rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-brass)] overflow-hidden flex items-center justify-center">
          {!imgError ? (
            <motion.div
              className="w-full h-full"
              style={shouldReduceMotion ? undefined : { x: photoX, y: photoY }}
            >
              <Image
                src={profile.photo}
                alt={`${profile.fullName} — Computer Science @ BINUS University`}
                fill
                sizes="(max-width: 640px) 100vw, 360px"
                className={`object-cover object-top transition-all duration-300 scale-[1.03] ${
                  monochrome ? "grayscale contrast-125 sepia-[.25]" : ""
                }`}
                priority
                onError={() => setImgError(true)}
              />
            </motion.div>
          ) : (
            <div className="p-6 text-center font-display text-sm text-[var(--accent-gold)]">
              EDWARD DANIEL
            </div>
          )}

          {/* Vignette */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

          <div className="absolute bottom-2.5 right-2.5 z-20">
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => {
                if (soundEnabled) retroSound.playToggle(!monochrome);
                setMonochrome((p) => !p);
              }}
              title="Toggle Portrait Tone"
              aria-pressed={monochrome}
              className="dungeon-btn rounded px-2.5 py-1 text-[10px] font-mono font-semibold bg-[var(--bg-primary)]/90 text-[var(--text-primary)]"
            >
              {monochrome ? "TONE: RELIC" : "TONE: COLOR"}
            </button>
          </div>
        </div>
      </div>

      {/* Attribute Ledger */}
      <div className="space-y-2.5 font-mono text-xs">
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-lg p-3 space-y-2">
          <div className="flex justify-between items-center text-[11px]">
            <span className="text-[var(--text-muted)]">ADVENTURER</span>
            <span className="font-bold text-[var(--text-primary)]">{profile.displayName}</span>
          </div>
          <div className="flex justify-between items-center text-[11px]">
            <span className="text-[var(--text-muted)]">GUILD</span>
            <span className="text-[var(--accent-gold)] font-semibold">{profile.guild}</span>
          </div>
          <div className="flex justify-between items-center text-[11px]">
            <span className="text-[var(--text-muted)]">DISCIPLINE</span>
            <span className="text-[var(--text-primary)]">CS (GPA {profile.gpa})</span>
          </div>
          <div className="flex justify-between items-center text-[11px]">
            <span className="text-[var(--text-muted)]">HONOR</span>
            <span className="text-[var(--accent-arcane)] font-semibold">FL &amp; FP (FYP)</span>
          </div>
          <div className="flex justify-between items-center text-[11px]">
            <span className="text-[var(--text-muted)]">REALM</span>
            <span className="text-[var(--text-secondary)]">{profile.location}</span>
          </div>
        </div>

        <div className="bg-[var(--accent-emerald)]/10 border border-[var(--accent-emerald)]/40 rounded-lg px-3 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="relative inline-flex w-2 h-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--accent-emerald)] opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-[var(--accent-emerald)]" />
            </span>
            <span className="font-mono text-[10px] font-bold text-[var(--accent-emerald)] tracking-wider">
              OPEN TO INTERNSHIPS
            </span>
          </div>
          <span className="text-[10px] font-bold text-[var(--accent-emerald)]">2026</span>
        </div>

        <a
          href={profile.resumeUrl}
          download={resume.fileName}
          onClick={() => soundEnabled && retroSound.playCoin()}
          suppressHydrationWarning
          className="dungeon-btn w-full rounded-lg py-2.5 bg-[var(--accent-ember)] hover:bg-[var(--accent-ember-hover)] text-white font-mono text-xs font-bold tracking-wider flex items-center justify-center gap-2"
          title="Download Curriculum Vitae (PDF)"
        >
          <DungeonScrollIcon size={15} />
          <span>DOWNLOAD CV (PDF)</span>
        </a>
      </div>
    </motion.div>
  );
}

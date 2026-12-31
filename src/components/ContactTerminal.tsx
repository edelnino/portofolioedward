"use client";

import { useEffect, useRef, useState } from "react";
import { useAutoAnimate } from "@formkit/auto-animate/react";
import { portfolioData } from "@/data/portfolio";
import {
  DungeonCheckIcon,
  DungeonCopyIcon,
  DungeonExternalIcon,
  DungeonMailIcon,
} from "./DungeonIcons";
import { retroSound } from "@/lib/audio";

interface ContactTerminalProps {
  soundEnabled: boolean;
}

interface LogLine {
  cmd?: string;
  output: string[];
}

const QUICK_COMMANDS = ["help", "about", "projects", "skills", "certs", "cv", "email", "clear"] as const;

export function ContactTerminal({ soundEnabled }: ContactTerminalProps) {
  const { profile, projects, skills, certificates } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [copyTick, setCopyTick] = useState(0);
  const [inputVal, setInputVal] = useState("");
  const [historyListRef] = useAutoAnimate<HTMLDivElement>({ duration: 180 });
  const scrollBoxRef = useRef<HTMLDivElement | null>(null);
  const [history, setHistory] = useState<LogLine[]>([
    {
      cmd: "./summon_guild_dossier.sh",
      output: [
        `ADVENTURER : ${profile.fullName}`,
        `GUILD      : ${profile.guild} (Computer Science • GPA ${profile.gpa})`,
        `HONOR      : Former Freshman Leader (FL) & Freshman Partner (FP) — FYP`,
        `DISCIPLINE : ${profile.role}`,
        `STATUS     : ${profile.status}`,
        `Click a rune command above or type 'help' below to inspect details.`,
      ],
    },
  ]);

  useEffect(() => {
    if (history.length > 1 && scrollBoxRef.current) {
      scrollBoxRef.current.scrollTop = scrollBoxRef.current.scrollHeight;
    }
  }, [history.length]);

  const copyEmail = () => {
    if (soundEnabled) retroSound.playCoin();
    navigator.clipboard.writeText(profile.socials.email);
    setCopied(true);
    setCopyTick((t) => t + 1);
    setTimeout(() => setCopied(false), 2500);
  };

  const executeCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;
    if (soundEnabled) retroSound.playSelect();

    if (cmd === "clear") {
      setHistory([]);
      setInputVal("");
      return;
    }

    let out: string[] = [];
    switch (cmd) {
      case "help":
        out = [
          "ARCANE CLI COMMANDS:",
          "  about     — Display developer background & summary",
          "  projects  — List featured software quests",
          "  skills    — Inspect equipped tech stack & tools",
          "  certs     — List verified leadership & academic seals",
          "  cv        — Display Curriculum Vitae / Scroll info",
          "  email     — Copy email address to clipboard",
          "  clear     — Clear rune terminal",
        ];
        break;
      case "about":
        out = [profile.about];
        break;
      case "projects":
        out = projects.map(
          (p, i) => `[0${i + 1}] ${p.title} (${p.year}) — ${p.stack.slice(0, 3).join(", ")}`
        );
        break;
      case "skills":
        out = skills.map(
          (s) => `${s.name}: ${s.items.map((item) => item.name).join(" • ")}`
        );
        break;
      case "certs":
      case "certificates":
        out = certificates.map(
          (c, i) => `[0${i + 1}] ${c.title} — ${c.issuer} (${c.issueDate})`
        );
        break;
      case "cv":
      case "resume":
        out = [
          "OFFICIAL SCROLL / RESUME:",
          `  Candidate : ${profile.fullName}`,
          `  Degree    : B.Comp.Sc. in ${profile.major} (${profile.guild})`,
          `  GPA       : ${profile.gpa}`,
          `  Status    : ${profile.status}`,
          `  File      : ${profile.resumeUrl}`,
        ];
        break;
      case "email":
      case "contact":
        navigator.clipboard.writeText(profile.socials.email);
        setCopied(true);
        setCopyTick((t) => t + 1);
        setTimeout(() => setCopied(false), 2500);
        out = [
          `EMAIL: ${profile.socials.email}`,
          `PHONE: ${profile.phone}`,
          `Email address copied to clipboard.`,
        ];
        break;
      default:
        out = [
          `Unknown rune: '${rawCmd}'. Type 'help' to see available commands.`,
        ];
    }

    setHistory((prev) => [...prev, { cmd: rawCmd, output: out }]);
    setInputVal("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (soundEnabled && e.key !== "Enter") {
      retroSound.playKeypress();
    }
    if (e.key === "Enter") {
      executeCommand(inputVal);
    }
  };

  return (
    <section id="contact" data-reveal className="py-16 md:py-20 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="max-w-6xl mx-auto px-4">
        <div data-reveal-item={0} className="mb-10 pb-4 border-b border-[var(--border-brass)]">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-2 h-2 rounded-full bg-[var(--accent-ember)] inline-block" />
            <span className="font-mono text-[11px] font-semibold tracking-widest text-[var(--accent-gold)] uppercase">
              07 // The Guild Hall
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            GET IN TOUCH
          </h2>
        </div>

        <div data-reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Contact Card */}
          <div data-reveal-item={0} className="lg:col-span-5 dungeon-panel rounded-xl p-6 space-y-5">
            <div>
              <span className="font-mono text-[10px] font-bold text-[var(--accent-emerald)] bg-[var(--accent-emerald)]/10 border border-[var(--accent-emerald)]/40 rounded px-2.5 py-0.5 inline-block mb-2">
                OPEN TO TECH INTERNSHIPS (2026)
              </span>
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Direct Contact Channels
              </h3>
              <p className="text-sm text-[var(--text-secondary)] mt-2 leading-relaxed">
                Seeking 2026 internship opportunities across Software Engineering, Frontend, Full-Stack, Mobile, or UI/UX teams. Reach out directly below.
              </p>
            </div>

            <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-lg p-4 space-y-3 font-mono text-xs">
              <div>
                <p className="text-[10px] font-bold text-[var(--text-muted)]">EMAIL ADDRESS</p>
                <p className="font-bold text-sm text-[var(--text-primary)] mt-0.5 break-all">
                  {profile.socials.email}
                </p>
              </div>
              <div className="pt-2 border-t border-[var(--border-subtle)]">
                <p className="text-[10px] font-bold text-[var(--text-muted)]">PHONE / WHATSAPP</p>
                <p className="font-bold text-xs text-[var(--text-primary)] mt-0.5">
                  {profile.phone}
                </p>
              </div>
              <div className="pt-2 border-t border-[var(--border-subtle)]">
                <p className="text-[10px] font-bold text-[var(--text-muted)]">LINKEDIN</p>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-xs text-[var(--accent-arcane)] hover:underline mt-0.5 inline-block break-all"
                >
                  linkedin.com/in/edwarddaniel1210
                </a>
              </div>
              <div className="pt-2 border-t border-[var(--border-subtle)]">
                <p className="text-[10px] font-bold text-[var(--text-muted)]">GITHUB PROFILE</p>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundEnabled && retroSound.playLaser()}
                  className="font-bold text-xs text-[var(--accent-arcane)] hover:underline mt-0.5 inline-block"
                >
                  github.com/edelnino
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                suppressHydrationWarning
                onClick={copyEmail}
                className="dungeon-btn w-full rounded-lg justify-center px-4 py-3 bg-[var(--accent-emerald)] text-white font-mono text-xs font-bold inline-flex items-center gap-2"
              >
                {copied ? (
                  <span key={copyTick} className="animate-confirm-pop inline-flex">
                    <DungeonCheckIcon size={14} />
                  </span>
                ) : (
                  <DungeonCopyIcon size={14} />
                )}
                <span>{copied ? "Email Copied to Clipboard!" : "Copy Email Address"}</span>
              </button>

              <a
                href={`mailto:${profile.socials.email}`}
                onClick={() => soundEnabled && retroSound.playLaser()}
                className="dungeon-btn w-full rounded-lg justify-center px-4 py-3 bg-[var(--accent-ember)] hover:bg-[var(--accent-ember-hover)] text-white font-mono text-xs font-bold inline-flex items-center gap-2"
              >
                <DungeonMailIcon size={14} />
                <span>Send Email Directly</span>
              </a>

              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundEnabled && retroSound.playLaser()}
                className="dungeon-btn w-full rounded-lg justify-center px-4 py-3 bg-[var(--bg-surface)] text-[var(--accent-gold)] font-mono text-xs font-semibold inline-flex items-center gap-2"
              >
                <DungeonExternalIcon size={14} />
                <span>Connect on LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Arcane CLI Terminal */}
          <div data-reveal-item={1} className="lg:col-span-7">
            <div className="bg-[var(--bg-terminal)] text-[#f3ead8] border border-[var(--border-brass)] rounded-xl p-5 sm:p-6 font-mono shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/15 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-ember)] inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-gold)] inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-arcane)] inline-block" />
                  <span className="text-[11px] font-bold tracking-wider text-[#d5c7ad] ml-2">
                    ARCANE_CONSOLE.SH
                  </span>
                </div>
                <span className="text-[10px] font-bold text-[var(--accent-arcane)]">
                  [CONNECTED]
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 mb-4 pb-3 border-b border-white/10">
                <span className="text-[10px] text-[#a69678] mr-1">RUNES:</span>
                {QUICK_COMMANDS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    suppressHydrationWarning
                    onClick={() => executeCommand(c)}
                    className="px-2.5 py-1 text-[11px] font-mono bg-[#181410] text-[var(--accent-arcane)] border border-[var(--accent-arcane)]/35 rounded hover:bg-[var(--accent-arcane)] hover:text-[#0e0c0a] transition-colors cursor-pointer"
                  >
                    {c}
                  </button>
                ))}
              </div>

              <div ref={scrollBoxRef} className="max-h-72 overflow-y-auto pr-1 mb-4">
                <div ref={historyListRef} className="space-y-3 text-xs sm:text-sm">
                  {history.map((item, idx) => (
                    <div key={idx} className="space-y-1">
                      {item.cmd ? (
                        <p className="text-[var(--accent-gold)] font-bold">
                          edward@sanctuary:~$ <span className="text-white">{item.cmd}</span>
                        </p>
                      ) : null}
                      <div className="bg-[#14110e] border-l-2 border-[var(--accent-arcane)] pl-3 py-2 space-y-1 text-xs text-[#d5c7ad]">
                        {item.output.map((line, lIdx) => (
                          <p key={lIdx} className="leading-relaxed">
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 bg-[#14110e] border border-[var(--border-brass)] rounded-lg px-3 py-2.5">
                <label
                  htmlFor="terminal-input"
                  className="text-[var(--accent-gold)] font-bold text-xs whitespace-nowrap"
                >
                  edward@sanctuary:~$
                </label>
                <input
                  id="terminal-input"
                  type="text"
                  suppressHydrationWarning
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type help, about, projects, skills, or clear..."
                  className="w-full bg-transparent text-[#f3ead8] text-xs focus:outline-none placeholder:text-[#a69678]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

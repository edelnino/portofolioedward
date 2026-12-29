"use client";

import { DungeonArrowUpIcon, DungeonD20Icon } from "./DungeonIcons";
import { retroSound } from "@/lib/audio";

interface FooterProps {
  soundEnabled: boolean;
}

export function Footer({ soundEnabled }: FooterProps) {
  const scrollToTop = () => {
    if (soundEnabled) retroSound.playWarp();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0a0807] text-[#d5c7ad] py-10 border-t border-[var(--border-brass)] relative z-10">
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center sm:text-left">
          <p className="font-display text-sm font-bold tracking-wider text-[var(--accent-gold)] inline-flex items-center gap-2">
            <DungeonD20Icon size={15} className="text-[var(--accent-ember)]" />
            <span>EDWARD DANIEL</span>
          </p>
          <p className="font-mono text-xs text-[#d5c7ad]">
            Computer Science @ BINUS University &bull; Former Freshman Leader &bull; Web, Mobile &amp; 3D Portfolio
          </p>
          <p className="font-mono text-[11px] text-[#a69678]">
            Crafted with Next.js, TypeScript, and Tailwind CSS.
          </p>
        </div>

        <button
          type="button"
          suppressHydrationWarning
          onClick={scrollToTop}
          aria-label="Return to top of page"
          className="dungeon-btn rounded-lg px-4 py-2.5 bg-[#1c1814] text-[#f3ead8] font-mono text-xs font-semibold inline-flex items-center gap-2"
        >
          <DungeonArrowUpIcon size={14} />
          <span>Ascend to Top</span>
        </button>
      </div>
    </footer>
  );
}

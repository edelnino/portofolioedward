"use client";

import { TechIconBadge, type TechIconKey } from "./TechIcons";

const MARQUEE_ITEMS: ReadonlyArray<{
  label: string;
  accent: string;
  iconKey: TechIconKey;
}> = [
  { label: "REACT 19", accent: "#38c6b4", iconKey: "react" },
  { label: "NEXT.JS", accent: "#f3ead8", iconKey: "nextjs" },
  { label: "TYPESCRIPT", accent: "#60a5fa", iconKey: "ts" },
  { label: "THREE.JS", accent: "#d4a853", iconKey: "threejs" },
  { label: "KOTLIN", accent: "#c084fc", iconKey: "kotlin" },
  { label: "JETPACK COMPOSE", accent: "#60a5fa", iconKey: "compose" },
  { label: "LARAVEL 12", accent: "#e06d2b", iconKey: "laravel" },
  { label: "SUPABASE", accent: "#10b981", iconKey: "supabase" },
  { label: "GOLANG", accent: "#38c6b4", iconKey: "go" },
  { label: "MYSQL", accent: "#d4a853", iconKey: "mysql" },
  { label: "POSTGRESQL", accent: "#60a5fa", iconKey: "postgres" },
  { label: "TAILWIND CSS", accent: "#38c6b4", iconKey: "tailwind" },
  { label: "VITE", accent: "#c084fc", iconKey: "vite" },
  { label: "FIGMA UI/UX", accent: "#f3ead8", iconKey: "cloud" },
  { label: "GIT & GITHUB", accent: "#e06d2b", iconKey: "git" },
];

export function TechMarquee() {
  return (
    <div
      aria-label="Core technology stack ticker"
      className="dungeon-marquee relative w-full overflow-hidden border-b border-[var(--border-brass)] bg-[#14110e] py-3 select-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-20 bg-gradient-to-r from-[#14110e] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-20 bg-gradient-to-l from-[#14110e] to-transparent"
      />

      <div className="dungeon-marquee-track flex w-max items-center">
        {[0, 1].map((dupIdx) => (
          <div
            key={dupIdx}
            aria-hidden={dupIdx === 1 ? "true" : undefined}
            className={`flex shrink-0 items-center ${dupIdx === 1 ? "dungeon-marquee-dup" : ""}`}
          >
            {MARQUEE_ITEMS.map((item) => (
              <span
                key={`${dupIdx}-${item.label}`}
                className="inline-flex items-center gap-2.5 px-4 font-mono text-[11px] font-semibold tracking-wider transition-colors duration-150 hover:text-[var(--accent-gold)]"
                style={{ color: item.accent }}
              >
                <TechIconBadge iconKey={item.iconKey} size="sm" />
                <span>{item.label}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

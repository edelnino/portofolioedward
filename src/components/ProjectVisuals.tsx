import React from "react";
import Image from "next/image";

export function ProjectVisualBanner({
  projectId,
  imageUrl,
  imageBg = "#15120f",
  title,
}: {
  projectId: string;
  imageUrl?: string;
  imageBg?: string;
  title?: string;
}) {
  if (imageUrl) {
    return (
      <div
        className="relative w-full h-full"
        style={{ backgroundColor: imageBg }}
      >
        <Image
          src={imageUrl}
          alt={title ? `${title} preview` : `${projectId} preview`}
          fill
          sizes="(max-width: 768px) 100vw, 560px"
          className="object-contain"
        />
      </div>
    );
  }

  return (
    <div className="w-full h-full flex items-center justify-center bg-[var(--bg-secondary)] text-[var(--accent-gold)] font-display text-sm tracking-widest">
      {projectId.toUpperCase()}
    </div>
  );
}

export function EngineeringPillarIllustration({ type }: { type: "fullstack" | "backend" | "ai" }) {
  if (type === "fullstack") {
    return (
      <div className="w-12 h-12 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-gold)] flex items-center justify-center shrink-0 text-[var(--accent-ember)]">
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="3" y="4" width="18" height="14" rx="2" />
          <line x1="3" y1="9" x2="21" y2="9" />
          <path d="M8 21h8" />
          <path d="M12 18v3" />
        </svg>
      </div>
    );
  }
  if (type === "backend") {
    return (
      <div className="w-12 h-12 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-gold)] flex items-center justify-center shrink-0 text-[var(--accent-arcane)]">
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
          <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
        </svg>
      </div>
    );
  }
  return (
    <div className="w-12 h-12 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-gold)] flex items-center justify-center shrink-0 text-[var(--accent-gold)]">
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    </div>
  );
}

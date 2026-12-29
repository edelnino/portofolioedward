"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { portfolioData, type Certificate } from "@/data/portfolio";
import {
  DungeonAwardIcon,
  DungeonCheckIcon,
  DungeonExternalIcon,
  DungeonScrollIcon,
} from "./DungeonIcons";
import { retroSound } from "@/lib/audio";

interface CertificatesSectionProps {
  soundEnabled: boolean;
}

export function CertificatesSection({ soundEnabled }: CertificatesSectionProps) {
  const { certificates } = portfolioData;
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  useEffect(() => {
    if (!selectedCert) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (soundEnabled) retroSound.playSelect();
        setSelectedCert(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCert, soundEnabled]);

  const openModal = (cert: Certificate) => {
    if (soundEnabled) retroSound.playSelect();
    setSelectedCert(cert);
  };

  const closeModal = () => {
    if (soundEnabled) retroSound.playSelect();
    setSelectedCert(null);
  };

  return (
    <section
      id="certificates"
      data-reveal
      className="relative py-16 md:py-20 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
    >
      <div className="max-w-6xl mx-auto px-4">
        <div
          data-reveal-item={0}
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10 pb-4 border-b border-[var(--border-brass)]"
        >
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-gold)] inline-block" />
              <span className="font-mono text-[11px] font-semibold tracking-widest text-[var(--accent-gold)] uppercase">
                05 // Seals of Honor
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              CERTIFICATES &amp; LEADERSHIP
            </h2>
          </div>

          <div className="flex items-center gap-2 bg-[var(--bg-elevated)] border border-[var(--border-brass)] rounded-lg px-3.5 py-2">
            <DungeonAwardIcon size={15} className="text-[var(--accent-gold)]" />
            <span className="font-mono text-[11px] font-semibold text-[var(--text-primary)]">
              {certificates.length} VERIFIED CREDENTIAL{certificates.length === 1 ? "" : "S"}
            </span>
          </div>
        </div>

        <div
          className={
            certificates.length === 1
              ? "max-w-2xl mx-auto"
              : "grid grid-cols-1 md:grid-cols-2 gap-7"
          }
        >
          {certificates.map((cert, index) => (
            <div
              key={cert.id}
              data-reveal
              data-reveal-item={index % 2}
              className="h-full"
            >
              <article className="h-full dungeon-card dungeon-card-interactive rounded-xl flex flex-col justify-between overflow-hidden">
                <div>
                  {/* Seal Plaque Header */}
                  <div className="group relative p-5 sm:p-6 border-b border-[var(--border-subtle)] bg-gradient-to-br from-[var(--bg-elevated)] to-[var(--bg-primary)]">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-[10px] font-bold tracking-widest text-[var(--accent-gold)] uppercase">
                        OFFICIAL SEAL // 0{index + 1}
                      </span>
                      <span className="font-mono text-[10px] font-semibold text-[var(--accent-arcane)] bg-[var(--accent-arcane)]/10 border border-[var(--accent-arcane)]/40 rounded px-2 py-0.5">
                        {cert.issueDate}
                      </span>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="w-11 h-11 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-gold)] flex items-center justify-center text-[var(--accent-gold)] shrink-0">
                        <DungeonAwardIcon size={20} />
                      </div>
                      <div>
                        <p className="font-mono text-[11px] font-semibold text-[var(--accent-ember)]">
                          {cert.issuer}
                        </p>
                        <h3 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)] leading-snug mt-0.5">
                          {cert.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 sm:p-6 space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] font-semibold text-[var(--accent-gold)] bg-[var(--accent-gold)]/10 border border-[var(--accent-gold)]/40 rounded px-2 py-0.5">
                        {cert.category}
                      </span>
                      {cert.credentialId ? (
                        <span className="inline-flex items-center gap-1.5 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded px-2 py-0.5 text-[11px] font-mono text-[var(--text-secondary)]">
                          <DungeonCheckIcon size={11} className="text-[var(--accent-arcane)]" />
                          <span>ID: <strong>{cert.credentialId}</strong></span>
                        </span>
                      ) : null}
                    </div>

                    {cert.summary ? (
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {cert.summary}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 pt-3.5 border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/40 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    suppressHydrationWarning
                    onClick={() => openModal(cert)}
                    className="dungeon-btn rounded-lg px-3.5 py-2 bg-[var(--bg-elevated)] text-[var(--accent-gold)] font-mono text-[11px] font-semibold inline-flex items-center gap-1.5"
                  >
                    <DungeonAwardIcon size={13} />
                    <span>Inspect Seal</span>
                  </button>

                  {cert.verifyUrl ? (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => soundEnabled && retroSound.playLaser()}
                      className="dungeon-btn rounded-lg px-3.5 py-2 bg-[var(--accent-arcane)] text-[#0e0c0a] font-mono text-[11px] font-bold inline-flex items-center gap-1.5"
                    >
                      <DungeonExternalIcon size={13} />
                      <span>Verify</span>
                    </a>
                  ) : null}

                  {cert.pdfUrl ? (
                    <a
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => soundEnabled && retroSound.playCoin()}
                      className="dungeon-btn rounded-lg px-3 py-2 bg-[var(--bg-surface)] text-[var(--text-primary)] font-mono text-[11px] font-semibold inline-flex items-center gap-1.5"
                    >
                      <DungeonScrollIcon size={13} />
                      <span>Open PDF</span>
                    </a>
                  ) : null}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedCert ? (
          <motion.div
            key="cert-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeModal();
            }}
          >
            <motion.div
              key="cert-modal-dialog"
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="w-full max-w-2xl dungeon-panel rounded-xl p-5 sm:p-6 max-h-[90vh] overflow-y-auto no-scrollbar relative"
            >
              <div className="flex items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-3 mb-4">
                <div>
                  <span className="font-mono text-[10px] font-bold bg-[var(--accent-ember)] text-white rounded px-2 py-0.5 inline-block mb-1.5">
                    {selectedCert.category}
                  </span>
                  <h3 id="cert-modal-title" className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)]">
                    {selectedCert.title}
                  </h3>
                  <p className="font-mono text-xs text-[var(--accent-gold)] font-semibold mt-1">
                    {selectedCert.issuer} &bull; {selectedCert.issueDate}
                  </p>
                </div>
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={closeModal}
                  aria-label="Close credential preview"
                  className="dungeon-btn rounded-md px-3 py-1 bg-[var(--bg-surface)] text-[var(--accent-gold)] font-mono text-xs font-bold shrink-0"
                >
                  ESC
                </button>
              </div>

              <div className="bg-[var(--bg-primary)] border border-[var(--border-brass)] rounded-lg p-6 text-center space-y-3 mb-4">
                <p className="font-mono text-[10px] tracking-widest text-[var(--accent-arcane)] uppercase font-bold">
                  VERIFIED ACADEMIC &amp; LEADERSHIP RECORD
                </p>
                <h4 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  {selectedCert.title}
                </h4>
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  Awarded to <strong className="text-[var(--text-primary)]">Edward Daniel</strong> &mdash; {selectedCert.issuer}
                </p>
                {selectedCert.summary ? (
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-lg mx-auto pt-1">
                    {selectedCert.summary}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)]">
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  Credential ID: <strong className="text-[var(--text-primary)]">{selectedCert.credentialId ?? "VERIFIED"}</strong>
                </span>
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={closeModal}
                  className="dungeon-btn rounded-md px-4 py-1.5 bg-[var(--accent-gold)] text-[#0e0c0a] font-mono text-xs font-bold"
                >
                  CLOSE
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { portfolioData, type Project, type ProjectImage } from "@/data/portfolio";
import {
  DungeonCodeIcon,
  DungeonExternalIcon,
  DungeonSwordIcon,
} from "./DungeonIcons";
import { ProjectVisualBanner } from "./ProjectVisuals";
import { retroSound } from "@/lib/audio";

interface ProjectsSectionProps {
  soundEnabled: boolean;
}

const CATEGORIES = ["All Quests", "Full-Stack", "Web & 3D", "Mobile"] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

function getProjectGallery(project: Project): ProjectImage[] {
  if (project.images && project.images.length > 0) {
    return project.images;
  }
  if (project.imageUrl) {
    return [{ src: project.imageUrl, label: "UI Preview", bg: "#15120f" }];
  }
  return [];
}

export function ProjectsSection({ soundEnabled }: ProjectsSectionProps) {
  const { projects } = portfolioData;
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("All Quests");
  const [expandedArchIds, setExpandedArchIds] = useState<Record<string, boolean>>({});
  const [activeSlideById, setActiveSlideById] = useState<Record<string, number>>({});
  const [previewModal, setPreviewModal] = useState<{ project: Project; slideIndex: number } | null>(null);

  useEffect(() => {
    if (!previewModal) return;
    const gallery = getProjectGallery(previewModal.project);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (soundEnabled) retroSound.playSelect();
        setPreviewModal(null);
      } else if (e.key === "ArrowLeft" && gallery.length > 1) {
        if (soundEnabled) retroSound.playSelect();
        setPreviewModal((prev) =>
          prev
            ? {
                ...prev,
                slideIndex: (prev.slideIndex - 1 + gallery.length) % gallery.length,
              }
            : null
        );
      } else if (e.key === "ArrowRight" && gallery.length > 1) {
        if (soundEnabled) retroSound.playSelect();
        setPreviewModal((prev) =>
          prev
            ? {
                ...prev,
                slideIndex: (prev.slideIndex + 1) % gallery.length,
              }
            : null
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewModal, soundEnabled]);

  const toggleCardView = (id: string) => {
    if (soundEnabled) retroSound.playToggle(!expandedArchIds[id]);
    setExpandedArchIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const stepSlide = (projectId: string, total: number, delta: number) => {
    if (total <= 1) return;
    if (soundEnabled) retroSound.playSelect();
    setActiveSlideById((prev) => {
      const curr = prev[projectId] ?? 0;
      return { ...prev, [projectId]: (curr + delta + total) % total };
    });
  };

  const filteredProjects = projects.filter((p) => {
    if (activeFilter === "All Quests") return true;
    const cat = p.category.toLowerCase();
    if (activeFilter === "Full-Stack") {
      return cat.includes("full-stack") || cat.includes("commerce");
    }
    if (activeFilter === "Web & 3D") {
      return cat.includes("web") || cat.includes("3d");
    }
    if (activeFilter === "Mobile") {
      return cat.includes("mobile");
    }
    return true;
  });

  return (
    <section id="projects" data-reveal className="relative py-16 md:py-20 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
      <div className="max-w-6xl mx-auto px-4">
        <div data-reveal-item={0} className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-9 pb-4 border-b border-[var(--border-brass)]">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-arcane)] inline-block" />
              <span className="font-mono text-[11px] font-semibold tracking-widest text-[var(--accent-gold)] uppercase">
                02 // Quest Board
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              FEATURED ENGINEERING WORK
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  suppressHydrationWarning
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    if (soundEnabled) retroSound.playSelect();
                    setActiveFilter(cat);
                  }}
                  className={`relative dungeon-btn rounded-lg px-3.5 py-1.5 font-mono text-[11px] font-semibold overflow-hidden ${
                    isActive
                      ? "text-white border-[var(--accent-ember)]"
                      : "bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="dungeon-project-filter"
                      transition={{ type: "spring", duration: 0.3, bounce: 0.12 }}
                      className="absolute inset-0 bg-[var(--accent-ember)]"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          transition={{ layout: { type: "spring", duration: 0.35, bounce: 0.08 } }}
          className={
            filteredProjects.length === 1
              ? "max-w-2xl mx-auto"
              : "grid grid-cols-1 md:grid-cols-2 gap-7"
          }
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredProjects.map((project, index) => {
              const showArch = Boolean(expandedArchIds[project.id]);
              const gallery = getProjectGallery(project);
              const activeSlideIdx = activeSlideById[project.id] ?? 0;
              const currentSlide = gallery[activeSlideIdx];
              const isSpanFull =
                filteredProjects.length > 1 &&
                filteredProjects.length % 2 === 1 &&
                index === 0;

              return (
                <motion.div
                  key={project.id}
                  layout="position"
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -8 }}
                  transition={{
                    layout: { type: "spring", duration: 0.35, bounce: 0.1 },
                    opacity: { duration: 0.2, ease: [0.23, 1, 0.32, 1] },
                    scale: { duration: 0.2, ease: [0.23, 1, 0.32, 1] },
                    y: { duration: 0.2, ease: [0.23, 1, 0.32, 1] },
                  }}
                  className={`h-full ${isSpanFull ? "md:col-span-2" : ""}`}
                >
                  <article
                    className={`h-full dungeon-card dungeon-card-interactive rounded-xl overflow-hidden ${
                      isSpanFull
                        ? "grid grid-cols-1 lg:grid-cols-12"
                        : "flex flex-col justify-between"
                    }`}
                  >
                    {/* Visual Banner */}
                    <div
                      className={`group/banner relative w-full bg-[#12100e] overflow-hidden ${
                        isSpanFull
                          ? "lg:col-span-6 h-56 sm:h-64 lg:h-full lg:min-h-[330px] border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)]"
                          : "h-52 sm:h-56 border-b border-[var(--border-subtle)]"
                      }`}
                    >
                      <div
                        aria-hidden={showArch}
                        className={`absolute inset-0 transition-[opacity,filter] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                          showArch ? "opacity-0 blur-[2px] pointer-events-none" : "opacity-100 blur-0"
                        }`}
                      >
                        <ProjectVisualBanner
                          projectId={project.id}
                          imageUrl={currentSlide?.src}
                          imageBg={currentSlide?.bg}
                          title={
                            currentSlide
                              ? `${project.title} — ${currentSlide.label}`
                              : project.title
                          }
                        />
                      </div>

                      {gallery.length > 0 && !showArch ? (
                        <button
                          type="button"
                          suppressHydrationWarning
                          onClick={() => {
                            if (soundEnabled) retroSound.playSelect();
                            setPreviewModal({ project, slideIndex: activeSlideIdx });
                          }}
                          aria-label={`Enlarge ${project.title} screenshot (${currentSlide.label})`}
                          title="Click to inspect full screenshot"
                          className="absolute inset-0 z-10 w-full h-full cursor-zoom-in bg-transparent"
                        >
                          <span className="sr-only">Enlarge {project.title} screenshot</span>
                        </button>
                      ) : null}

                      {/* Architecture Notes Overlay */}
                      <div
                        aria-hidden={!showArch}
                        className={`absolute inset-0 w-full h-full bg-[#12100e] text-[#f3ead8] p-5 flex flex-col justify-center font-mono text-xs overflow-y-auto transition-[opacity,filter] duration-200 ${
                          showArch ? "opacity-100 blur-0 z-10" : "opacity-0 blur-[2px] pointer-events-none"
                        }`}
                      >
                        <p className="font-mono text-[10px] font-bold tracking-widest text-[var(--accent-gold)] mb-2.5 border-b border-[var(--border-subtle)] pb-1.5">
                          ARCHITECTURE NOTES // {project.badge}
                        </p>
                        <ul className="space-y-2 text-[11px] leading-relaxed text-[#d5c7ad]">
                          {project.highlights.map((h, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-[var(--accent-arcane)] font-bold shrink-0">&rsaquo;</span>
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Slide Controls */}
                      {!showArch && currentSlide && gallery.length > 1 ? (
                        <div className="absolute bottom-2.5 left-2.5 z-20 flex items-center gap-1 bg-[var(--bg-primary)]/92 border border-[var(--border-brass)] rounded-md px-2 py-0.5">
                          <button
                            type="button"
                            suppressHydrationWarning
                            onClick={() => stepSlide(project.id, gallery.length, -1)}
                            aria-label={`Previous ${project.title} screenshot`}
                            className="font-mono text-xs px-1 text-[var(--text-primary)] hover:text-[var(--accent-gold)] cursor-pointer"
                          >
                            &lt;
                          </button>
                          <span className="font-mono text-[10px] font-semibold text-[var(--text-secondary)] px-1 select-none">
                            0{activeSlideIdx + 1}/0{gallery.length}
                            <span className="hidden lg:inline text-[var(--text-muted)]">
                              {" "}
                              &middot; {currentSlide.label}
                            </span>
                          </span>
                          <button
                            type="button"
                            suppressHydrationWarning
                            onClick={() => stepSlide(project.id, gallery.length, 1)}
                            aria-label={`Next ${project.title} screenshot`}
                            className="font-mono text-xs px-1 text-[var(--text-primary)] hover:text-[var(--accent-gold)] cursor-pointer"
                          >
                            &gt;
                          </button>
                        </div>
                      ) : null}

                      {/* Switcher */}
                      <div className="absolute bottom-2.5 right-2.5 z-20">
                        <button
                          type="button"
                          suppressHydrationWarning
                          onClick={() => toggleCardView(project.id)}
                          className="dungeon-btn rounded-md px-2.5 py-1 text-[10px] font-mono font-semibold bg-[var(--bg-primary)]/92 text-[var(--accent-gold)]"
                        >
                          {showArch ? "Visual Preview" : "Architecture Notes"}
                        </button>
                      </div>
                    </div>

                    {/* Content */}
                    <div
                      className={`flex flex-col justify-between ${
                        isSpanFull ? "lg:col-span-6" : "flex-1"
                      }`}
                    >
                      <div className="p-5 sm:p-6">
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="font-mono text-[10px] font-bold bg-[var(--bg-elevated)] text-[var(--accent-gold)] border border-[var(--border-brass)] rounded px-2 py-0.5">
                            QUEST 0{index + 1}
                          </span>

                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] font-semibold text-[var(--accent-ember)] bg-[var(--accent-ember)]/10 border border-[var(--accent-ember)]/35 rounded px-2 py-0.5">
                              {project.category}
                            </span>
                            <span className="text-[11px] font-mono font-semibold text-[var(--text-muted)]">
                              {project.year}
                            </span>
                          </div>
                        </div>

                        <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] mb-2">
                          {project.title}
                        </h3>

                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      {/* Footer Stack & Links */}
                      <div className="px-5 sm:px-6 pb-5 pt-3.5 border-t border-[var(--border-subtle)] space-y-4 bg-[var(--bg-secondary)]/55">
                        <div className="flex flex-wrap gap-1.5">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="text-[11px] font-mono font-medium px-2 py-0.5 bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)] rounded"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                          {project.githubRepos && project.githubRepos.length > 0 ? (
                            project.githubRepos.map((repo) => (
                              <a
                                key={repo.url}
                                href={repo.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => soundEnabled && retroSound.playLaser()}
                                className="dungeon-btn rounded-lg px-3.5 py-2 bg-[var(--bg-elevated)] text-[var(--text-primary)] font-mono text-[11px] font-semibold inline-flex items-center gap-1.5"
                              >
                                <DungeonCodeIcon size={13} />
                                <span>{repo.label}</span>
                              </a>
                            ))
                          ) : (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => soundEnabled && retroSound.playLaser()}
                              className="dungeon-btn rounded-lg px-3.5 py-2 bg-[var(--bg-elevated)] text-[var(--text-primary)] font-mono text-[11px] font-semibold inline-flex items-center gap-1.5"
                            >
                              <DungeonCodeIcon size={13} />
                              <span>Source Code</span>
                            </a>
                          )}

                          {project.demoUrl ? (
                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => soundEnabled && retroSound.playPowerUp()}
                              className="dungeon-btn rounded-lg px-3.5 py-2 bg-[var(--accent-ember)] hover:bg-[var(--accent-ember-hover)] text-white font-mono text-[11px] font-bold inline-flex items-center gap-1.5"
                            >
                              <DungeonSwordIcon size={13} />
                              <span>Live Demo</span>
                              <DungeonExternalIcon size={12} />
                            </a>
                          ) : null}

                          <button
                            type="button"
                            suppressHydrationWarning
                            onClick={() => toggleCardView(project.id)}
                            className="dungeon-btn rounded-lg px-3 py-2 bg-[var(--bg-surface)] text-[var(--accent-gold)] font-mono text-[11px] font-semibold"
                          >
                            {showArch ? "Hide Notes" : "Highlights"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {previewModal ? (
          (() => {
            const modalGallery = getProjectGallery(previewModal.project);
            const activeSlide = modalGallery[previewModal.slideIndex] ?? modalGallery[0];
            if (!activeSlide) return null;

            return (
              <motion.div
                key="project-preview-backdrop"
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-preview-title"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                onClick={(e) => {
                  if (e.target === e.currentTarget) {
                    if (soundEnabled) retroSound.playSelect();
                    setPreviewModal(null);
                  }
                }}
              >
                <motion.div
                  key="project-preview-dialog"
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 8 }}
                  transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                  className="w-full max-w-4xl dungeon-panel rounded-xl p-5 sm:p-6 max-h-[92vh] overflow-y-auto no-scrollbar relative"
                >
                  <div className="flex items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-3 mb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="font-mono text-[10px] font-bold bg-[var(--accent-ember)] text-white rounded px-2 py-0.5">
                          {previewModal.project.category}
                        </span>
                        <span className="font-mono text-xs font-semibold text-[var(--text-muted)]">
                          {activeSlide.label} ({previewModal.slideIndex + 1}/{modalGallery.length})
                        </span>
                      </div>
                      <h3
                        id="project-preview-title"
                        className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)]"
                      >
                        {previewModal.project.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      suppressHydrationWarning
                      onClick={() => {
                        if (soundEnabled) retroSound.playSelect();
                        setPreviewModal(null);
                      }}
                      aria-label="Close project screenshot preview"
                      className="dungeon-btn rounded-md px-3 py-1 bg-[var(--bg-surface)] text-[var(--accent-gold)] font-mono text-xs font-bold shrink-0"
                    >
                      ESC
                    </button>
                  </div>

                  <div className="mb-4 flex items-center justify-center">
                    <div
                      className="w-fit max-w-full rounded-lg border border-[var(--border-brass)] overflow-hidden"
                      style={{ backgroundColor: activeSlide.bg ?? "#15120f" }}
                    >
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={activeSlide.src}
                          src={activeSlide.src}
                          alt={`${previewModal.project.title} — ${activeSlide.label}`}
                          initial={{ opacity: 0, scale: 0.985 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.985 }}
                          transition={{ duration: 0.16 }}
                          className="block max-w-full max-h-[66vh] w-auto h-auto"
                        />
                      </AnimatePresence>
                    </div>
                  </div>

                  {modalGallery.length > 1 ? (
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
                      <div className="flex flex-wrap items-center gap-2">
                        {modalGallery.map((img, idx) => (
                          <button
                            key={img.src}
                            type="button"
                            suppressHydrationWarning
                            onClick={() => {
                              if (soundEnabled) retroSound.playSelect();
                              setPreviewModal({ ...previewModal, slideIndex: idx });
                              setActiveSlideById((prev) => ({
                                ...prev,
                                [previewModal.project.id]: idx,
                              }));
                            }}
                            className={`dungeon-btn rounded-md px-3 py-1.5 font-mono text-[11px] font-semibold ${
                              idx === previewModal.slideIndex
                                ? "bg-[var(--accent-gold)] text-[#0e0c0a]"
                                : "bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                            }`}
                          >
                            0{idx + 1}. {img.label}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          suppressHydrationWarning
                          onClick={() => {
                            if (soundEnabled) retroSound.playSelect();
                            const nextIdx =
                              (previewModal.slideIndex - 1 + modalGallery.length) %
                              modalGallery.length;
                            setPreviewModal({ ...previewModal, slideIndex: nextIdx });
                            setActiveSlideById((prev) => ({
                              ...prev,
                              [previewModal.project.id]: nextIdx,
                            }));
                          }}
                          className="dungeon-btn rounded-md px-3 py-1.5 bg-[var(--bg-surface)] font-mono text-xs font-semibold text-[var(--text-primary)]"
                        >
                          &lt; Prev
                        </button>
                        <button
                          type="button"
                          suppressHydrationWarning
                          onClick={() => {
                            if (soundEnabled) retroSound.playSelect();
                            const nextIdx =
                              (previewModal.slideIndex + 1) % modalGallery.length;
                            setPreviewModal({ ...previewModal, slideIndex: nextIdx });
                            setActiveSlideById((prev) => ({
                              ...prev,
                              [previewModal.project.id]: nextIdx,
                            }));
                          }}
                          className="dungeon-btn rounded-md px-3 py-1.5 bg-[var(--bg-surface)] font-mono text-xs font-semibold text-[var(--text-primary)]"
                        >
                          Next &gt;
                        </button>
                      </div>
                    </div>
                  ) : null}
                </motion.div>
              </motion.div>
            );
          })()
        ) : null}
      </AnimatePresence>
    </section>
  );
}

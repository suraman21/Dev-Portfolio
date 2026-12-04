"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Images } from "lucide-react";
import { useCms } from "@/components/cms/CmsProvider";
import { resolveProjectTheme } from "@/lib/project-theme";
import { normalizeGalleryItems } from "@/lib/project-gallery";
import { ProjectMediaFrame } from "@/components/ui/ProjectMediaFrame";
import { MagneticButton } from "@/components/ui/MagneticButton";

/**
 * NATIVE HORIZONTAL SCROLL-SNAP CAROUSEL ("Selected Work")
 *
 * Identical, buttery-smooth behavior on Mobile, Tablet, Laptop, Desktop & 4K:
 * - A real `overflow-x` scroll container (`.touch-reel`) runs on the browser's
 *   GPU compositor with native momentum — no vertical-scroll hijacking, no
 *   sticky pin, no per-frame transforms, so it never janks or "stacks".
 * - One full-width slide per project + `scroll-snap-type: x mandatory` and
 *   `scroll-snap-stop: always` => ONE swipe / scroll = EXACTLY ONE project.
 * - Prev/next buttons, pagination dots and arrow keys glide one slide at a time.
 * - Normal document flow -> can never overlap the sections above/below.
 */
export function SelectedWorkReel() {
  const { data } = useCms();
  const scrollRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const lastIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const visibleProjects = useMemo(
    () => data.projects.filter((p) => p.published !== false && p.featured !== false),
    [data.projects]
  );

  const resolvedThemes = useMemo(
    () => visibleProjects.map((p) => resolveProjectTheme(p.theme)),
    [visibleProjects]
  );

  const totalSlides = visibleProjects.length + 1;

  const activeSectionBg =
    activeIndex < resolvedThemes.length
      ? resolvedThemes[activeIndex].sectionBg
      : "#EFECE4";

  // Glide exactly one full-width slide at a time (buttons, dots, keys).
  const goToSlide = useCallback(
    (idx: number) => {
      const el = scrollRef.current;
      if (!el) return;
      const bounded = Math.max(0, Math.min(totalSlides - 1, idx));
      el.scrollTo({ left: bounded * el.clientWidth, behavior: "smooth" });
    },
    [totalSlides]
  );

  // Lightweight, rAF-throttled read of native scroll position (no card re-renders).
  const syncActive = useCallback(() => {
    rafRef.current = null;
    const el = scrollRef.current;
    if (!el) return;
    const width = el.clientWidth || 1;
    const idx = Math.max(0, Math.min(totalSlides - 1, Math.round(el.scrollLeft / width)));
    if (idx !== lastIndexRef.current) {
      lastIndexRef.current = idx;
      setActiveIndex(idx);
    }
    const max = Math.max(1, el.scrollWidth - el.clientWidth);
    const progress = Math.max(0, Math.min(1, el.scrollLeft / max));
    if (progressBarRef.current) {
      progressBarRef.current.style.width = `${Math.max(12, progress * 100)}%`;
    }
  }, [totalSlides]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const onScroll = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(syncActive);
      }
    };
    el.addEventListener("scroll", onScroll, { passive: true });

    // Keep the active slide perfectly framed when the viewport width changes.
    let lastWidth = el.clientWidth;
    const onResize = () => {
      if (el.clientWidth !== lastWidth) {
        lastWidth = el.clientWidth;
        el.scrollLeft = lastIndexRef.current * el.clientWidth;
      }
    };
    window.addEventListener("resize", onResize, { passive: true });

    syncActive();
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [syncActive, visibleProjects.length]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goToSlide(lastIndexRef.current + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToSlide(lastIndexRef.current - 1);
    }
  };

  const currentStr = String(Math.min(activeIndex + 1, totalSlides)).padStart(2, "0");
  const totalStr = String(totalSlides).padStart(2, "0");

  return (
    <section
      id="selected-work"
      aria-label="Selected Work Showcase"
      className="relative z-20 py-16 transition-colors duration-300 sm:py-20 lg:py-24"
      style={{ backgroundColor: activeSectionBg }}
    >
      {/* Header + Progress + Prev/Next Controls */}
      <div className="shell z-20 flex items-center justify-between gap-3 sm:gap-6">
        <div className="min-w-0">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-obsidian)]/70 sm:text-xs">
            {data.site.workReelEyebrow || "Selected Work"}
          </span>
          <h2 className="mt-0.5 truncate text-lg font-bold leading-tight text-[var(--ink-obsidian)] sm:text-2xl lg:text-h3">
            {data.site.workReelHeadline || "Featured"}{" "}
            <span className="font-editorial font-normal italic text-[var(--orange-lacquer)]">
              {data.site.workReelHighlight || "Products"}
            </span>
          </h2>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3.5">
          <div className="flex items-center gap-2 rounded-full border border-black/10 bg-white/90 px-3 py-1.5 sm:gap-3 sm:px-4 sm:py-2">
            <span className="font-mono text-[11px] font-bold text-[var(--ink-obsidian)] sm:text-xs">
              {currentStr} / {totalStr}
            </span>
            <div className="h-1.5 w-14 overflow-hidden rounded-full bg-black/10 sm:w-28">
              <div
                ref={progressBarRef}
                className="h-full rounded-full bg-gradient-to-r from-[var(--neon-teal)] to-[var(--neon-orange)]"
                style={{ width: "12%" }}
              />
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5">
            <button
              type="button"
              onClick={() => goToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous project"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-black/15 bg-white text-[var(--ink-obsidian)] hover:border-[var(--neon-teal)] disabled:opacity-35 sm:h-9 sm:w-9"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => goToSlide(activeIndex + 1)}
              disabled={activeIndex >= totalSlides - 1}
              aria-label="Next project"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-black/15 bg-white text-[var(--ink-obsidian)] hover:border-[var(--neon-orange)] disabled:opacity-35 sm:h-9 sm:w-9"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="shell mt-3">
        <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-obsidian)]/45 sm:text-[11px]">
          Swipe or use the arrows — one project at a time
        </p>
      </div>

      {/* Native horizontal scroll-snap track (one full-width slide per project) */}
      <div
        ref={scrollRef}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured projects — swipe or use arrow keys"
        className="touch-reel mt-6 w-full py-4 outline-none sm:mt-8"
      >
        {visibleProjects.map((project, idx) => {
          const theme = resolvedThemes[idx];
          return (
            <div
              key={project.id || project.slug}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${totalSlides}: ${project.title}`}
              className="flex w-full shrink-0 snap-start snap-always items-center justify-center px-[var(--safe-x)]"
            >
              <article
                style={{
                  background: theme.cardBg,
                  borderColor: theme.cardBorder,
                  boxShadow: theme.cardShadow,
                }}
                className="relative flex w-full max-w-[400px] overflow-hidden rounded-[24px] border-2 p-4 sm:max-w-[600px] sm:rounded-[28px] sm:p-6 lg:max-w-[1080px] lg:rounded-[32px] lg:p-9 xl:p-10"
              >
                {/* Dynamic Per-Project Top Color Bar */}
                <div
                  aria-hidden="true"
                  className="absolute left-0 right-0 top-0 h-1.5 sm:h-2"
                  style={{ background: theme.topBarGradient }}
                />

                <div className="flex w-full flex-col gap-3.5 pt-1 sm:gap-5 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8">
                  {/* Product Image Showcase */}
                  <div className="relative w-full lg:order-2 lg:col-span-6">
                    <ProjectMediaFrame
                      media={project.media}
                      theme={project.theme}
                      title={project.title}
                      liveUrl={project.liveUrl}
                      compact
                      priority={idx === 0}
                    />
                    {normalizeGalleryItems(project.media.gallery).length > 0 && (
                      <Link
                        href={`/work/${project.slug}#visual-showcase`}
                        className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--ink-obsidian)]/85 px-2.5 py-1 text-[10px] font-semibold text-[#F7F5F0] shadow-md backdrop-blur-md transition-colors hover:bg-[var(--ink-obsidian)] sm:text-[11px]"
                      >
                        <Images className="h-3 w-3 text-[var(--neon-teal)]" />
                        <span>+{normalizeGalleryItems(project.media.gallery).length} more</span>
                      </Link>
                    )}
                  </div>

                  {/* Plain-English Project Summary */}
                  <div className="flex flex-col justify-between gap-2.5 sm:gap-4 lg:order-1 lg:col-span-6">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[11px] font-bold sm:px-3.5 sm:py-1 sm:text-xs"
                        style={{ backgroundColor: theme.badgeBg, color: theme.badgeText }}
                      >
                        {project.category}
                      </span>
                      <span
                        className="truncate text-[11px] font-semibold sm:text-xs"
                        style={{ color: theme.mutedColor }}
                      >
                        {project.client} · {project.year}
                      </span>
                    </div>

                    <h3
                      className="text-xl font-bold leading-tight sm:text-2xl lg:text-h2"
                      style={{ color: theme.titleColor }}
                    >
                      {project.title}
                    </h3>

                    <p
                      className="line-clamp-2 max-w-[44ch] text-xs leading-relaxed sm:text-sm lg:line-clamp-none lg:text-body"
                      style={{ color: theme.bodyColor }}
                    >
                      {project.tagline}
                    </p>

                    <div
                      className="rounded-xl border px-3 py-2 sm:rounded-2xl sm:px-4 sm:py-3"
                      style={{
                        backgroundColor: theme.resultBg,
                        borderColor: theme.resultBorder,
                      }}
                    >
                      <div
                        className="text-[10px] font-bold uppercase tracking-wider sm:text-[11px]"
                        style={{ color: theme.resultLabelColor }}
                      >
                        Key Result
                      </div>
                      <div
                        className="mt-0.5 text-xs font-bold leading-snug sm:text-base lg:text-lg"
                        style={{ color: theme.accentInk }}
                      >
                        {project.keyResult}
                      </div>
                    </div>

                    <div className="hidden flex-wrap gap-1.5 sm:flex lg:gap-2">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border px-3 py-1 text-xs font-semibold"
                          style={{
                            backgroundColor: theme.chipBg,
                            borderColor: theme.chipBorder,
                            color: theme.chipText,
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-0.5">
                      <Link
                        href={`/work/${project.slug}`}
                        style={{ backgroundColor: theme.ctaBg, color: theme.ctaText }}
                        className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98] sm:min-h-[46px] sm:w-auto sm:text-sm"
                      >
                        <span>View Case Study</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          );
        })}

        {/* End-Cap Slide Leading to Full Portfolio Index */}
        <div
          role="group"
          aria-roledescription="slide"
          aria-label={`${totalSlides} of ${totalSlides}: Browse all work`}
          className="flex w-full shrink-0 snap-start snap-always items-center justify-center px-[var(--safe-x)]"
        >
          <div className="flex w-full max-w-[380px] flex-col justify-between gap-6 rounded-[24px] border-2 border-[#00E5CC]/40 bg-[var(--ink-obsidian)] p-6 text-[#F7F5F0] shadow-[0_24px_60px_-20px_rgba(15,23,26,0.45)] sm:max-w-[480px] sm:rounded-[28px] sm:p-8 lg:max-w-[520px] lg:rounded-[32px] lg:p-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--neon-teal)]">
                {data.site.workReelEndEyebrow || "All Projects"}
              </span>
              <h3 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl lg:text-h2">
                {data.site.workReelEndHeadline || "Want to see the full"}{" "}
                <span className="font-editorial font-normal italic text-[var(--neon-orange)]">
                  {data.site.workReelEndHighlight || "portfolio?"}
                </span>
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-white/75 sm:text-sm">
                {data.site.workReelEndDescription ||
                  "Browse every shipped website and web app with real project imagery and engineering breakdowns."}
              </p>
            </div>

            <div className="space-y-3">
              <MagneticButton href="/work" variant="primary" className="w-full sm:w-auto">
                {data.site.workReelEndCta || "Browse All Work"} <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <div className="text-[11px] text-white/55 sm:text-xs">
                {totalSlides} of {totalSlides} · end of selected work
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Status Bar with Tappable Pagination Dots */}
      <div className="shell mt-6 flex items-center justify-between gap-3 text-[11px] font-medium text-[var(--ink-obsidian)]/70 sm:mt-8 sm:text-xs">
        <div className="flex items-center gap-1.5">
          {Array.from({ length: totalSlides }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => goToSlide(idx)}
              aria-label={`Jump to project ${idx + 1}`}
              aria-current={idx === activeIndex}
              className={`h-2 cursor-pointer rounded-full transition-all duration-200 ${
                idx === activeIndex
                  ? "w-7 bg-[var(--ink-obsidian)]"
                  : "w-2 bg-[var(--ink-obsidian)]/25 hover:bg-[var(--ink-obsidian)]/50"
              }`}
            />
          ))}
        </div>
        <Link href="/work" className="font-bold text-[var(--ink-obsidian)] hover:underline">
          View all work →
        </Link>
      </div>
    </section>
  );
}

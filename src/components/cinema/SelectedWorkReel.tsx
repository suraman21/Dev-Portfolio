"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Images } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCms } from "@/components/cms/CmsProvider";
import { resolveProjectTheme } from "@/lib/project-theme";
import { normalizeGalleryItems } from "@/lib/project-gallery";
import { ProjectMediaFrame } from "@/components/ui/ProjectMediaFrame";
import { MagneticButton } from "@/components/ui/MagneticButton";

/**
 * PINNED HORIZONTAL SCROLL ("Selected Work") — industry-standard GSAP ScrollTrigger.
 *
 * When the section reaches the top of the viewport it PINS (vertical scroll
 * "locks"), then continued scrolling glides the card rail horizontally, scrubbed
 * 1:1 to the native scroll position. Buttery on every device because:
 * - ScrollTrigger `pin` + `scrub` runs the translate on the GPU compositor.
 * - LenisBridge already sets `ignoreMobileResize: true` (no address-bar jank) and
 *   syncs Lenis smooth wheel -> ScrollTrigger.update for comfortable desktop feel.
 * - Rail-sized cards (several visible) glide continuously — not a discrete slideshow.
 * - `invalidateOnRefresh` recomputes travel on resize / font load.
 * Reduced-motion users get a plain native overflow-x rail instead of the pin.
 */
export function SelectedWorkReel() {
  const { data } = useCms();
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const lastIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [nativeMode, setNativeMode] = useState(false);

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

  const setActive = useCallback((idx: number) => {
    const bounded = Math.max(0, Math.min(totalSlides - 1, idx));
    if (bounded !== lastIndexRef.current) {
      lastIndexRef.current = bounded;
      setActiveIndex(bounded);
    }
  }, [totalSlides]);

  // Jump to a card via buttons / dots / arrow keys (works in both modes).
  const goToSlide = useCallback(
    (idx: number) => {
      const bounded = Math.max(0, Math.min(totalSlides - 1, idx));
      const st = stRef.current;
      if (st) {
        const target = st.start + (bounded / Math.max(1, totalSlides - 1)) * (st.end - st.start);
        window.scrollTo({ top: target, behavior: "smooth" });
        return;
      }
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (viewport && track) {
        const child = track.children[bounded] as HTMLElement | undefined;
        if (child) viewport.scrollTo({ left: child.offsetLeft - 24, behavior: "smooth" });
      }
    },
    [totalSlides]
  );

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!section || !track || !viewport) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Reduced motion: plain native horizontal scroll, no pin / scrub.
    if (reduced) {
      setNativeMode(true);
      const onScroll = () => {
        const childWidth = (track.children[0] as HTMLElement | undefined)?.offsetWidth || 1;
        const gap = 24;
        setActive(Math.round(viewport.scrollLeft / (childWidth + gap)));
        const max = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
        if (progressBarRef.current) {
          progressBarRef.current.style.width = `${Math.max(6, (viewport.scrollLeft / max) * 100)}%`;
        }
      };
      viewport.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      return () => viewport.removeEventListener("scroll", onScroll);
    }

    setNativeMode(false);
    const distance = () => Math.max(0, track.scrollWidth - section.clientWidth);

    const ctx = gsap.context(() => {
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: true,
          start: "top top",
          end: () => "+=" + distance(),
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.width = `${Math.max(6, self.progress * 100)}%`;
            }
            setActive(Math.round(self.progress * (totalSlides - 1)));
          },
        },
      });
      stRef.current = tween.scrollTrigger ?? null;
    }, section);

    return () => {
      stRef.current = null;
      ctx.revert();
    };
  }, [totalSlides, setActive]);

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
      ref={sectionRef}
      id="selected-work"
      aria-label="Selected Work Showcase"
      className={`relative z-20 flex w-full flex-col justify-between overflow-hidden transition-colors duration-300 ${
        nativeMode
          ? "py-16 sm:py-20"
          : "h-[100svh] min-h-[600px] pt-[74px] pb-[78px] md:pt-[92px] md:pb-8 lg:pt-24"
      }`}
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
                style={{ width: "6%" }}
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

      {/* Horizontal rail — pinned & scrubbed by vertical scroll (native overflow under reduced motion) */}
      <div
        ref={viewportRef}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured projects — scroll to move sideways"
        className={`my-auto w-full outline-none ${
          nativeMode ? "touch-reel py-4" : "overflow-hidden"
        }`}
      >
        <div
          ref={trackRef}
          className="flex flex-nowrap items-stretch gap-4 pl-[var(--safe-x)] pr-[8vw] will-change-transform sm:gap-6 lg:pr-[10vw]"
        >
          {visibleProjects.map((project, idx) => {
            const theme = resolvedThemes[idx];
            return (
              <article
                key={project.id || project.slug}
                style={{
                  background: theme.cardBg,
                  borderColor: theme.cardBorder,
                  boxShadow: theme.cardShadow,
                }}
                className="relative flex w-[82vw] max-w-[380px] shrink-0 flex-col overflow-hidden rounded-[26px] border-2 p-5 sm:w-[400px] sm:max-w-none sm:rounded-[28px] sm:p-6 lg:w-[440px]"
              >
                <div
                  aria-hidden="true"
                  className="absolute left-0 right-0 top-0 h-1.5 sm:h-2"
                  style={{ background: theme.topBarGradient }}
                />

                {/* Image */}
                <div className="relative w-full pt-1">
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

                {/* Summary */}
                <div className="mt-4 flex flex-1 flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="rounded-full px-3 py-0.5 text-[11px] font-bold"
                      style={{ backgroundColor: theme.badgeBg, color: theme.badgeText }}
                    >
                      {project.category}
                    </span>
                    <span
                      className="truncate text-[11px] font-semibold"
                      style={{ color: theme.mutedColor }}
                    >
                      {project.client} · {project.year}
                    </span>
                  </div>

                  <h3
                    className="text-xl font-bold leading-tight sm:text-2xl"
                    style={{ color: theme.titleColor }}
                  >
                    {project.title}
                  </h3>

                  <p
                    className="line-clamp-2 text-xs leading-relaxed sm:text-sm"
                    style={{ color: theme.bodyColor }}
                  >
                    {project.tagline}
                  </p>

                  <div
                    className="rounded-2xl border px-4 py-3"
                    style={{ backgroundColor: theme.resultBg, borderColor: theme.resultBorder }}
                  >
                    <div
                      className="text-[10px] font-bold uppercase tracking-wider"
                      style={{ color: theme.resultLabelColor }}
                    >
                      Key Result
                    </div>
                    <div
                      className="mt-0.5 text-sm font-bold leading-snug sm:text-base"
                      style={{ color: theme.accentInk }}
                    >
                      {project.keyResult}
                    </div>
                  </div>

                  <div className="mt-auto pt-1">
                    <Link
                      href={`/work/${project.slug}`}
                      style={{ backgroundColor: theme.ctaBg, color: theme.ctaText }}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98] sm:text-sm"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}

          {/* End-Cap Card */}
          <div className="flex w-[82vw] max-w-[380px] shrink-0 flex-col justify-between gap-6 rounded-[26px] border-2 border-[#00E5CC]/40 bg-[var(--ink-obsidian)] p-6 text-[#F7F5F0] shadow-[0_24px_60px_-20px_rgba(15,23,26,0.45)] sm:w-[400px] sm:max-w-none sm:rounded-[28px] sm:p-8 lg:w-[440px]">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--neon-teal)]">
                {data.site.workReelEndEyebrow || "All Projects"}
              </span>
              <h3 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">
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
              <MagneticButton href="/work" variant="primary" className="w-full">
                {data.site.workReelEndCta || "Browse All Work"} <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <div className="text-[11px] text-white/55 sm:text-xs">
                Keep scrolling down to continue ↓
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Status Bar with Tappable Pagination Dots */}
      <div className="shell z-20 flex items-center justify-between gap-3 text-[11px] font-medium text-[var(--ink-obsidian)]/70 sm:text-xs">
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

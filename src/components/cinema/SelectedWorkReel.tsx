"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCms } from "@/components/cms/CmsProvider";
import { resolveProjectTheme } from "@/lib/project-theme";
import { WorkRailCard, WorkSlideCard, WorkEndCapCard } from "./WorkReelCards";

/**
 * SELECTED WORK — two native scroll behaviors, one set of cards.
 *
 * DESKTOP / PC (>=1024px with a mouse or trackpad) → PINNED HORIZONTAL SCROLL.
 * The industry-standard GSAP ScrollTrigger `pin` + `scrub` pattern: when the
 * section reaches the top of the viewport it pins (vertical scroll "locks"),
 * then continued scrolling glides the card rail sideways, mapped 1:1 to the
 * scroll position. Several cards are visible at once and move continuously —
 * a real horizontal scroll, not a slideshow.
 *   • Runs on the GPU compositor; LenisBridge already syncs Lenis smooth wheel
 *     into ScrollTrigger.update and sets `ignoreMobileResize`.
 *   • `invalidateOnRefresh` recomputes travel on resize / font load.
 *
 * MOBILE / TABLET / TOUCH / REDUCED MOTION → NATIVE SWIPE CAROUSEL (unchanged).
 * A real `overflow-x` scroll container with the OS's own momentum: one full-width
 * slide per project, `scroll-snap-type: x mandatory` + `scroll-snap-stop: always`.
 * No pin, no transforms, no vertical-scroll hijacking.
 *
 * Both modes share the header, counter, progress bar, arrows, dots and arrow keys.
 */
type ReelMode = "swipe" | "pin";

export function SelectedWorkReel() {
  const { data } = useCms();
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  // SSR + first paint use the plain carousel; upgraded to the pinned rail after mount.
  const [mode, setMode] = useState<ReelMode>("swipe");
  const pinned = mode === "pin";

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
    activeIndex < resolvedThemes.length ? resolvedThemes[activeIndex].sectionBg : "#EFECE4";

  const setActive = useCallback(
    (idx: number) => {
      const bounded = Math.max(0, Math.min(totalSlides - 1, idx));
      if (bounded !== lastIndexRef.current) {
        lastIndexRef.current = bounded;
        setActiveIndex(bounded);
      }
    },
    [totalSlides]
  );

  const setProgress = useCallback((ratio: number) => {
    if (progressBarRef.current) {
      progressBarRef.current.style.width = `${Math.max(8, Math.min(1, ratio) * 100)}%`;
    }
  }, []);

  /* Decide the mode: pinned horizontal scroll only on a real desktop pointer. */
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const resolve = () => setMode(desktop.matches && !reduced.matches ? "pin" : "swipe");
    resolve();
    desktop.addEventListener("change", resolve);
    reduced.addEventListener("change", resolve);
    return () => {
      desktop.removeEventListener("change", resolve);
      reduced.removeEventListener("change", resolve);
    };
  }, []);

  /* DESKTOP: pin the section and scrub the rail with vertical scroll. */
  useEffect(() => {
    if (!pinned) return;
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    gsap.registerPlugin(ScrollTrigger);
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
            setProgress(self.progress);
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
  }, [pinned, totalSlides, setActive, setProgress]);

  /* MOBILE / TABLET: rAF-throttled read of the native scroll position. */
  const syncActive = useCallback(() => {
    rafRef.current = null;
    const el = viewportRef.current;
    if (!el) return;
    const width = el.clientWidth || 1;
    setActive(Math.round(el.scrollLeft / width));
    const max = Math.max(1, el.scrollWidth - el.clientWidth);
    setProgress(el.scrollLeft / max);
  }, [setActive, setProgress]);

  useEffect(() => {
    if (pinned) return;
    const el = viewportRef.current;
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
  }, [pinned, syncActive, visibleProjects.length]);

  /* Buttons / dots / arrow keys drive whichever scroll mode is active. */
  const goToSlide = useCallback(
    (idx: number) => {
      const bounded = Math.max(0, Math.min(totalSlides - 1, idx));
      const st = stRef.current;
      if (st) {
        const target = st.start + (bounded / Math.max(1, totalSlides - 1)) * (st.end - st.start);
        window.scrollTo({ top: target, behavior: "smooth" });
        return;
      }
      const el = viewportRef.current;
      if (el) el.scrollTo({ left: bounded * el.clientWidth, behavior: "smooth" });
    },
    [totalSlides]
  );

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

  const endCapCopy = {
    eyebrow: data.site.workReelEndEyebrow || "All Projects",
    headline: data.site.workReelEndHeadline || "Want to see the full",
    highlight: data.site.workReelEndHighlight || "portfolio?",
    description:
      data.site.workReelEndDescription ||
      "Browse every shipped website and web app with real project imagery and engineering breakdowns.",
    cta: data.site.workReelEndCta || "Browse All Work",
  };

  const cards = visibleProjects.map((project, idx) =>
    pinned ? (
      <WorkRailCard
        key={project.id || project.slug}
        project={project}
        theme={resolvedThemes[idx]}
        priority={idx === 0}
      />
    ) : (
      <WorkSlideCard
        key={project.id || project.slug}
        project={project}
        theme={resolvedThemes[idx]}
        priority={idx === 0}
      />
    )
  );

  const endCap = (
    <WorkEndCapCard
      variant={pinned ? "rail" : "slide"}
      copy={endCapCopy}
      footnote={
        pinned
          ? "Keep scrolling down to continue ↓"
          : `${totalSlides} of ${totalSlides} · end of selected work`
      }
      ariaLabel={`${totalSlides} of ${totalSlides}: Browse all work`}
    />
  );

  return (
    <section
      ref={sectionRef}
      id="selected-work"
      aria-label="Selected Work Showcase"
      className={`relative z-20 w-full transition-colors duration-300 ${
        pinned
          ? "flex h-[100svh] min-h-[560px] flex-col justify-between overflow-hidden pt-[92px] pb-8 lg:pt-24"
          : "py-16 sm:py-20 lg:py-24"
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
                style={{ width: "8%" }}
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
          {pinned
            ? "Keep scrolling — the projects glide sideways"
            : "Swipe or use the arrows — one project at a time"}
        </p>
      </div>

      {/* Pinned rail on desktop · native scroll-snap carousel on touch */}
      <div
        ref={viewportRef}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={
          pinned
            ? "Featured projects — scroll to move sideways"
            : "Featured projects — swipe or use arrow keys"
        }
        className={
          pinned
            ? "flex min-h-0 w-full flex-1 overflow-hidden outline-none"
            : "touch-reel mt-6 w-full py-4 outline-none sm:mt-8"
        }
      >
        {pinned ? (
          <div
            ref={trackRef}
            className="flex h-full flex-nowrap items-center gap-6 pl-[var(--safe-x)] pr-[10vw] will-change-transform"
          >
            {cards}
            {endCap}
          </div>
        ) : (
          <>
            {cards}
            {endCap}
          </>
        )}
      </div>

      {/* Bottom Status Bar with Tappable Pagination Dots */}
      <div
        className={`shell z-20 flex items-center justify-between gap-3 text-[11px] font-medium text-[var(--ink-obsidian)]/70 sm:text-xs ${
          pinned ? "" : "mt-6 sm:mt-8"
        }`}
      >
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

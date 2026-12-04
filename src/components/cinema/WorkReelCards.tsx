"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Images } from "lucide-react";
import type { Project } from "@/types/cms";
import type { ResolvedProjectTheme } from "@/lib/project-theme";
import { normalizeGalleryItems } from "@/lib/project-gallery";
import { ProjectMediaFrame } from "@/components/ui/ProjectMediaFrame";
import { MagneticButton } from "@/components/ui/MagneticButton";

/**
 * Presentational cards for the Selected Work reel.
 *
 * Two layouts, same content & per-project theming:
 * - `WorkRailCard`  → compact vertical card for the DESKTOP pinned horizontal rail
 *                     (several cards visible at once, gliding sideways).
 * - `WorkSlideCard` → wide one-per-view slide for the MOBILE/TABLET swipe carousel.
 */

interface WorkCardProps {
  project: Project;
  theme: ResolvedProjectTheme;
  priority?: boolean;
}

export interface WorkEndCapCopy {
  eyebrow: string;
  headline: string;
  highlight: string;
  description: string;
  cta: string;
}

function GalleryLink({ slug, count }: { slug: string; count: number }) {
  if (count <= 0) return null;
  return (
    <Link
      href={`/work/${slug}#visual-showcase`}
      className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--ink-obsidian)]/85 px-2.5 py-1 text-[10px] font-semibold text-[#F7F5F0] shadow-md backdrop-blur-md transition-colors hover:bg-[var(--ink-obsidian)] sm:text-[11px]"
    >
      <Images className="h-3 w-3 text-[var(--neon-teal)]" />
      <span>+{count} more</span>
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* DESKTOP: vertical rail card (pinned horizontal scroll)              */
/* ------------------------------------------------------------------ */
export function WorkRailCard({ project, theme, priority = false }: WorkCardProps) {
  const galleryCount = normalizeGalleryItems(project.media.gallery).length;

  return (
    <article
      style={{
        background: theme.cardBg,
        borderColor: theme.cardBorder,
        boxShadow: theme.cardShadow,
      }}
      /* Width tracks viewport height too, and `max-h-full` caps the card to the
         pinned rail height — on short laptop screens the preview image shrinks
         (below) instead of the text or the CTA ever being cut off. */
      className="relative flex max-h-full w-[min(440px,52vh)] shrink-0 flex-col overflow-hidden rounded-[28px] border-2 p-5 xl:w-[min(480px,52vh)]"
    >
      <div
        aria-hidden="true"
        className="absolute left-0 right-0 top-0 h-2"
        style={{ background: theme.topBarGradient }}
      />

      <div className="relative min-h-0 w-full shrink overflow-hidden pt-1">
        <ProjectMediaFrame
          media={project.media}
          theme={project.theme}
          title={project.title}
          liveUrl={project.liveUrl}
          compact
          priority={priority}
          aspectClass="aspect-[16/9]"
        />
        <GalleryLink slug={project.slug} count={galleryCount} />
      </div>

      <div className="mt-4 flex shrink-0 flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="rounded-full px-3 py-0.5 text-[11px] font-bold"
            style={{ backgroundColor: theme.badgeBg, color: theme.badgeText }}
          >
            {project.category}
          </span>
          <span className="truncate text-[11px] font-semibold" style={{ color: theme.mutedColor }}>
            {project.client} · {project.year}
          </span>
        </div>

        <h3 className="text-xl font-bold leading-tight xl:text-2xl" style={{ color: theme.titleColor }}>
          {project.title}
        </h3>

        <p
          className="line-clamp-2 text-xs leading-relaxed xl:text-sm"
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
            className="mt-0.5 text-sm font-bold leading-snug xl:text-base"
            style={{ color: theme.accentInk }}
          >
            {project.keyResult}
          </div>
        </div>

        <div className="mt-auto pt-1">
          <Link
            href={`/work/${project.slug}`}
            style={{ backgroundColor: theme.ctaBg, color: theme.ctaText }}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>View Case Study</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* MOBILE / TABLET: full-width swipe slide (unchanged)                 */
/* ------------------------------------------------------------------ */
export function WorkSlideCard({ project, theme, priority = false }: WorkCardProps) {
  const galleryCount = normalizeGalleryItems(project.media.gallery).length;

  return (
    <div className="flex w-full shrink-0 snap-start snap-always items-center justify-center px-[var(--safe-x)]">
      <article
        style={{
          background: theme.cardBg,
          borderColor: theme.cardBorder,
          boxShadow: theme.cardShadow,
        }}
        className="relative flex w-full max-w-[400px] overflow-hidden rounded-[24px] border-2 p-4 sm:max-w-[600px] sm:rounded-[28px] sm:p-6 lg:max-w-[1080px] lg:rounded-[32px] lg:p-9 xl:p-10"
      >
        <div
          aria-hidden="true"
          className="absolute left-0 right-0 top-0 h-1.5 sm:h-2"
          style={{ background: theme.topBarGradient }}
        />

        <div className="flex w-full flex-col gap-3.5 pt-1 sm:gap-5 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="relative w-full lg:order-2 lg:col-span-6">
            <ProjectMediaFrame
              media={project.media}
              theme={project.theme}
              title={project.title}
              liveUrl={project.liveUrl}
              compact
              priority={priority}
            />
            <GalleryLink slug={project.slug} count={galleryCount} />
          </div>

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
              style={{ backgroundColor: theme.resultBg, borderColor: theme.resultBorder }}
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
}

/* ------------------------------------------------------------------ */
/* End cap → full portfolio index                                      */
/* ------------------------------------------------------------------ */
export function WorkEndCapCard({
  variant,
  copy,
  footnote,
  ariaLabel,
}: {
  variant: "rail" | "slide";
  copy: WorkEndCapCopy;
  footnote: string;
  ariaLabel: string;
}) {
  const inner = (
    <div
      className={
        variant === "rail"
          ? "flex max-h-full w-[min(440px,52vh)] shrink-0 flex-col justify-between gap-6 overflow-hidden rounded-[28px] border-2 border-[#00E5CC]/40 bg-[var(--ink-obsidian)] p-8 text-[#F7F5F0] shadow-[0_24px_60px_-20px_rgba(15,23,26,0.45)] xl:w-[min(480px,52vh)]"
          : "flex w-full max-w-[380px] flex-col justify-between gap-6 rounded-[24px] border-2 border-[#00E5CC]/40 bg-[var(--ink-obsidian)] p-6 text-[#F7F5F0] shadow-[0_24px_60px_-20px_rgba(15,23,26,0.45)] sm:max-w-[480px] sm:rounded-[28px] sm:p-8 lg:max-w-[520px] lg:rounded-[32px] lg:p-10"
      }
    >
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--neon-teal)]">
          {copy.eyebrow}
        </span>
        <h3
          className={`mt-3 font-bold leading-tight ${
            variant === "rail" ? "text-2xl xl:text-3xl" : "text-2xl sm:text-3xl lg:text-h2"
          }`}
        >
          {copy.headline}{" "}
          <span className="font-editorial font-normal italic text-[var(--neon-orange)]">
            {copy.highlight}
          </span>
        </h3>
        <p className="mt-3 text-xs leading-relaxed text-white/75 sm:text-sm">{copy.description}</p>
      </div>

      <div className="space-y-3">
        <MagneticButton
          href="/work"
          variant="primary"
          className={variant === "rail" ? "w-full" : "w-full sm:w-auto"}
        >
          {copy.cta} <ArrowRight className="h-4 w-4" />
        </MagneticButton>
        <div className="text-[11px] text-white/55 sm:text-xs">{footnote}</div>
      </div>
    </div>
  );

  if (variant === "rail") {
    return (
      <div
        role="group"
        aria-roledescription="slide"
        aria-label={ariaLabel}
        className="flex h-full shrink-0 items-center"
      >
        {inner}
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={ariaLabel}
      className="flex w-full shrink-0 snap-start snap-always items-center justify-center px-[var(--safe-x)]"
    >
      {inner}
    </div>
  );
}

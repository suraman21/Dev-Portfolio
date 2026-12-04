"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CheckCircle2, Globe, ShoppingBag, LayoutDashboard } from "lucide-react";
import type { BuildStep } from "@/types/cms";
import { useCms } from "@/components/cms/CmsProvider";
import { resolveSlideTheme } from "@/lib/slide-themes";

function easeOutCubic(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - clamped, 3);
}

/** Distinct, high-contrast visual card per slide */
function StepVisual({
  step,
  slideIndex,
  totalSlides,
}: {
  step: BuildStep;
  slideIndex: number;
  totalSlides: number;
}) {
  const theme = resolveSlideTheme(step.accent, slideIndex);
  const isDarkCard = theme.isDarkCard;
  const totalFormatted = String(totalSlides).padStart(2, "0");

  return (
    <div className={`relative overflow-hidden rounded-[30px] p-7 sm:p-9 ${theme.cardClass}`}>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full blur-3xl ${theme.orbClass}`}
      />

      <div className="relative z-10 space-y-6">
        <div className="flex items-center justify-between">
          <span
            className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${theme.iconBoxClass}`}
          >
            {step.visualType === "strategy" && <Globe className="h-6 w-6" />}
            {step.visualType === "engineering" && <ShoppingBag className="h-6 w-6" />}
            {step.visualType === "craft" && <LayoutDashboard className="h-6 w-6" />}
          </span>
          <span
            className={`font-mono text-xs font-bold ${
              isDarkCard ? "text-white/60" : "text-[var(--ink-muted)]"
            }`}
          >
            {step.number} / {totalFormatted}
          </span>
        </div>

        {/* Big Clear Metric Anchor */}
        <div
          className={`rounded-2xl p-6 ${
            isDarkCard
              ? "border border-white/12 bg-white/5"
              : "border border-[var(--border-mineral)] bg-white"
          }`}
        >
          <div className={`text-4xl sm:text-5xl font-bold tracking-tight ${theme.statTextClass}`}>
            {step.statValue}
          </div>
          <div
            className={`mt-1.5 text-sm font-medium ${
              isDarkCard ? "text-white/75" : "text-[var(--ink-slate)]"
            }`}
          >
            {step.statLabel}
          </div>
        </div>

        {/* Clean Visual Diagram Specific to Each Step */}
        {step.visualType === "strategy" && (
          <div className="grid grid-cols-3 gap-2.5 text-center">
            {[
              { label: "Brand Sites", spec: "Story-first" },
              { label: "Landing Pages", spec: "Convert" },
              { label: "Bilingual", spec: "አማርኛ / EN" },
            ].map((item) => (
              <div
                key={item.label}
                className={`rounded-2xl border p-3.5 ${
                  isDarkCard
                    ? "border-white/15 bg-white/8"
                    : "border-[#00D2BC]/45 bg-[#EEFCF9]"
                }`}
              >
                <div
                  className={`text-xs font-bold ${
                    isDarkCard ? "text-white" : "text-[#0F171A]"
                  }`}
                >
                  {item.label}
                </div>
                <div
                  className={`mt-0.5 text-[11px] font-semibold ${
                    isDarkCard ? "text-[#00E5CC]" : "text-[#006B60]"
                  }`}
                >
                  {item.spec}
                </div>
              </div>
            ))}
          </div>
        )}

        {step.visualType === "engineering" && (
          <div className="space-y-3 rounded-2xl bg-[#19120E] p-5 text-[#FFF7F2]">
            <div className="text-xs font-semibold text-white/70">A complete buying journey</div>
            <div className="flex items-center gap-1.5">
              {["Browse", "Order", "Pay", "Book / Deliver"].map((stage, i, arr) => (
                <div key={stage} className="flex flex-1 items-center gap-1.5">
                  <span className="flex-1 rounded-xl border border-white/15 bg-white/8 px-2 py-2 text-center text-[11px] font-bold text-white">
                    {stage}
                  </span>
                  {i < arr.length - 1 && (
                    <span className="text-[#FF6B35]" aria-hidden="true">→</span>
                  )}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {["Telebirr", "CBE Birr", "Cash", "WhatsApp"].map((method) => (
                <span
                  key={method}
                  className="rounded-full bg-[#FF5A1F]/18 px-2.5 py-1 text-[10px] font-bold text-[#FFB088]"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        )}

        {step.visualType === "craft" && (
          <div className="rounded-2xl border border-white/15 bg-[#0F171A] p-5">
            <div className="flex items-center justify-between">
              <div className="text-sm font-bold text-white">Your Admin Panel</div>
              <span className="rounded-full bg-[#00E5CC] px-3 py-1 font-mono text-[10px] font-bold text-[#0F171A]">
                ● LIVE
              </span>
            </div>
            <div className="mt-3 space-y-2">
              {["Edit projects & text", "Upload images", "Manage inbox"].map((row) => (
                <div
                  key={row}
                  className="flex items-center justify-between rounded-xl border border-white/12 bg-white/6 px-3 py-2"
                >
                  <span className="text-xs font-medium text-white/80">{row}</span>
                  <CheckCircle2 className="h-4 w-4 text-[#00E5CC]" />
                </div>
              ))}
            </div>
            <div className="mt-3 text-[11px] font-medium text-white/55">
              Save → live for every visitor. No code, no redeploy.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * PURE CSS `position: sticky` MULTI-SLIDE FULL-SCREEN STORY ("How I Build")
 *
 * - Zero GSAP `pin: true` spacers -> mathematically IMPOSSIBLE to overlap `SelectedWorkReel`
 *   even when you have 3, 5, 8, or 12+ dynamically loaded CMS slides!
 * - Desktop (>=1024px): Full-screen sticky stage driven at native 60–120Hz via GPU `translate3d`.
 * - Mobile (<1024px): Native CSS sticky card stack with capped top offsets.
 */
export function HowIBuildDeck() {
  const { data } = useCms();
  const buildSteps = data.buildSteps;
  const desktopOuterRef = useRef<HTMLDivElement>(null);
  const desktopStickyRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lastIndexRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  slideRefs.current.length = buildSteps.length;
  const slideCount = buildSteps.length;

  const updateSlidesFromScroll = useCallback(() => {
    rafRef.current = null;
    const outer = desktopOuterRef.current;
    const sticky = desktopStickyRef.current;
    if (!outer || !sticky || slideCount < 2) return;
    if (window.innerWidth < 1024) return;

    const scrollable = Math.max(1, outer.offsetHeight - sticky.offsetHeight);
    const rect = outer.getBoundingClientRect();
    const rawProgress = Math.max(0, Math.min(1, -rect.top / scrollable));
    const stageFloat = rawProgress * (slideCount - 1);

    for (let i = 0; i < slideCount; i++) {
      const el = slideRefs.current[i];
      if (!el) continue;

      if (i === 0) {
        const exit = Math.max(0, Math.min(1, stageFloat));
        const scale = 1 - 0.055 * exit;
        const opacity = 1 - 0.85 * exit;
        el.style.transform = `translate3d(0, 0%, 0) scale(${scale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);
      } else {
        const enter = Math.max(0, Math.min(1, stageFloat - (i - 1)));
        const exit = Math.max(0, Math.min(1, stageFloat - i));
        const yPercent = (1 - easeOutCubic(enter)) * 102;
        const scale = 1 - 0.055 * exit;
        const opacity = enter <= 0.001 ? 1 : 1 - 0.85 * exit;
        el.style.transform = `translate3d(0, ${yPercent.toFixed(2)}%, 0) scale(${scale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);
      }
    }

    const nextIdx = Math.min(slideCount - 1, Math.round(stageFloat));
    if (nextIdx !== lastIndexRef.current) {
      lastIndexRef.current = nextIdx;
      setActiveIndex(nextIdx);
    }
  }, [slideCount]);

  useEffect(() => {
    const schedule = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(updateSlidesFromScroll);
      }
    };

    // Initial paint position
    updateSlidesFromScroll();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [updateSlidesFromScroll]);

  const jumpToSlide = (idx: number) => {
    const safeIdx = Math.max(0, Math.min(slideCount - 1, idx));
    lastIndexRef.current = safeIdx;
    setActiveIndex(safeIdx);

    const outer = desktopOuterRef.current;
    const sticky = desktopStickyRef.current;
    if (outer && sticky && slideCount > 1) {
      const outerTop = outer.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(1, outer.offsetHeight - sticky.offsetHeight);
      const targetY = outerTop + (safeIdx / (slideCount - 1)) * scrollable;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  const totalFormatted = String(slideCount).padStart(2, "0");
  const currentFormatted = String(Math.min(activeIndex + 1, slideCount)).padStart(2, "0");
  const firstTheme = resolveSlideTheme(buildSteps[0]?.accent, 0);
  const desktopOuterHeightVh = 100 + Math.max(0, slideCount - 1) * 58;

  return (
    <section
      id="how-i-build"
      aria-label="What I Build — Websites, Web Apps & Systems"
      className="relative z-10"
    >
      {/* DESKTOP / LAPTOP: Pure CSS Sticky Full-Screen Color-Coded Slides (Zero Pin Overlap!) */}
      <div
        ref={desktopOuterRef}
        className="relative hidden lg:block w-full"
        style={{ height: `${desktopOuterHeightVh}vh` }}
      >
        <div
          ref={desktopStickyRef}
          className="sticky top-0 h-screen w-full overflow-hidden border-y border-[var(--border-mineral)]"
          style={{ background: firstTheme.bgStyle }}
        >
          {/* Minimal Clean Progress Dots Reflecting Active Slide Color */}
          <div className="pointer-events-none absolute left-0 right-0 top-22 z-40 shell">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-white/90 backdrop-blur-md border border-[var(--border-mineral)] px-4 py-1.5 text-xs font-semibold text-[var(--ink-slate)] shadow-sm">
                What I Build ·{" "}
                <strong className="text-[var(--ink-obsidian)]">
                  {currentFormatted} / {totalFormatted}
                </strong>
              </span>

              <div className="pointer-events-auto flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-md border border-[var(--border-mineral)] px-3.5 py-2 shadow-sm">
                {buildSteps.map((s, idx) => {
                  const dotTheme = resolveSlideTheme(s.accent, idx);
                  return (
                    <button
                      key={s.id || `${s.number}-${idx}`}
                      type="button"
                      onClick={() => jumpToSlide(idx)}
                      aria-label={`Jump to ${s.label}`}
                      className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                        idx === activeIndex
                          ? dotTheme.dotActiveClass
                          : "w-2.5 bg-[#0F171A]/20 hover:bg-[#0F171A]/45"
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* Full-Screen Sliding Color Chapters */}
          <div className="relative h-full w-full">
            {buildSteps.map((step, idx) => {
              const theme = resolveSlideTheme(step.accent, idx);
              return (
                <div
                  key={step.id || `${step.number}-${idx}`}
                  ref={(el) => {
                    slideRefs.current[idx] = el;
                  }}
                  className="absolute inset-0 flex items-center pt-16 will-change-transform"
                  style={{
                    background: theme.bgStyle,
                    zIndex: idx + 1,
                    transform: idx === 0 ? "translate3d(0, 0%, 0)" : "translate3d(0, 102%, 0)",
                  }}
                >
                  <div className="shell grid grid-cols-12 gap-12 items-center">
                    <div className="col-span-7 space-y-6">
                      <span
                        className={`inline-flex rounded-full px-4 py-1.5 text-xs font-bold shadow-sm ${theme.badgeClass}`}
                      >
                        {step.label}
                      </span>

                      <h2 className="text-h2 font-bold text-[var(--ink-obsidian)]">
                        {step.title}{" "}
                        <span className={`font-editorial italic font-normal ${theme.highlightClass}`}>
                          {step.highlight}
                        </span>
                      </h2>

                      <p className="text-body-lg max-w-[54ch] text-[#28363B]">{step.description}</p>

                      <ul className="space-y-3 pt-2">
                        {step.points.map((point, pIdx) => (
                          <li
                            key={`${point}-${pIdx}`}
                            className="flex items-start gap-3 text-[15px] font-semibold text-[var(--ink-obsidian)]"
                          >
                            <CheckCircle2 className={`mt-0.5 h-5 w-5 shrink-0 ${theme.checkClass}`} />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="col-span-5">
                      <StepVisual step={step} slideIndex={idx} totalSlides={slideCount} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* MOBILE / TABLET: Clean Native CSS Sticky Stack (Capped top offset so 4-12+ slides never overflow) */}
      <div className="lg:hidden border-y border-[var(--border-mineral)] bg-[var(--bg-alabaster)] py-16">
        <div className="shell mb-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--teal-deep)]">
            What I Build
          </span>
          <h2 className="mt-2 text-h2 font-bold text-[var(--ink-obsidian)]">
            From brand sites to{" "}
            <span className="font-editorial italic font-normal text-[var(--orange-lacquer)]">
              booking systems & web apps.
            </span>
          </h2>
        </div>

        <div className="shell space-y-6">
          {buildSteps.map((step, idx) => {
            const theme = resolveSlideTheme(step.accent, idx);
            return (
              <article
                key={step.id || `${step.number}-${idx}`}
                style={{
                  top: `${76 + Math.min(idx, 4) * 10}px`,
                  background: theme.mobileCardStyle,
                }}
                className={`sticky rounded-3xl p-6 shadow-[0_18px_40px_-18px_rgba(15,23,26,0.16)] ${theme.mobileBorderClass}`}
              >
                <div className="flex items-center justify-between">
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${theme.badgeClass}`}>
                    {step.label}
                  </span>
                  <span className="font-mono text-xs font-bold text-[var(--ink-obsidian)]">
                    {step.number}/{totalFormatted}
                  </span>
                </div>

                <h3 className="mt-4 text-xl sm:text-h3 font-bold text-[var(--ink-obsidian)]">
                  {step.title}{" "}
                  <span className={`font-editorial italic font-normal ${theme.highlightClass}`}>
                    {step.highlight}
                  </span>
                </h3>
                <p className="mt-2 text-sm text-[#28363B]">{step.description}</p>

                <div className="mt-3.5 flex items-baseline gap-2.5 rounded-2xl border border-black/10 bg-white/85 px-4 py-2.5">
                  <span className={`text-xl font-bold ${theme.highlightClass}`}>
                    {step.statValue}
                  </span>
                  <span className="text-xs font-medium text-[var(--ink-slate)]">
                    {step.statLabel}
                  </span>
                </div>

                <ul className="mt-4 space-y-2 border-t border-black/10 pt-4">
                  {step.points.map((point, pIdx) => (
                    <li
                      key={`${point}-${pIdx}`}
                      className="flex items-start gap-2.5 text-sm font-medium text-[var(--ink-obsidian)]"
                    >
                      <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${theme.checkClass}`} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";
import { ChevronDown, Quote } from "lucide-react";
import type { Testimonial } from "@/types/cms";

/**
 * Testimonial card with a smart "Read more" toggle: long quotes are clamped to a
 * tidy preview that fits the box; the toggle only appears when the text actually
 * overflows (measured live, so it adapts to any screen width). Short quotes show
 * in full with no button.
 */
export function TestimonialCard({
  item,
  accent = "teal",
}: {
  item: Testimonial;
  accent?: "teal" | "orange";
}) {
  const [expanded, setExpanded] = useState(false);
  const [overflowing, setOverflowing] = useState(false);
  const quoteRef = useRef<HTMLParagraphElement>(null);
  const quoteId = useId();

  // Measure overflow only while collapsed, so expanding doesn't erase the flag.
  useLayoutEffect(() => {
    const el = quoteRef.current;
    if (!el || expanded) return;
    const check = () => setOverflowing(el.scrollHeight > el.clientHeight + 1);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [item.quote, expanded]);

  const showToggle = overflowing || expanded;

  return (
    <blockquote className="porcelain-card flex flex-col justify-between rounded-3xl p-7">
      <div>
        <Quote
          className={`mb-4 h-6 w-6 ${
            accent === "orange" ? "text-[var(--neon-orange)]" : "text-[var(--neon-teal)]"
          }`}
        />
        <p
          id={quoteId}
          ref={quoteRef}
          className={`text-[15px] leading-relaxed text-[var(--ink-obsidian)] ${
            expanded ? "" : "line-clamp-4"
          }`}
        >
          &ldquo;{item.quote}&rdquo;
        </p>

        {showToggle && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-controls={quoteId}
            className="mt-2 inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-[var(--teal-deep)] transition-colors hover:text-[var(--orange-lacquer)]"
          >
            {expanded ? "Show less" : "Read more"}
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
            />
          </button>
        )}
      </div>

      <div className="mt-6 border-t border-[var(--border-mineral)] pt-4">
        {item.result && (
          <div className="mb-3 inline-block rounded-full bg-[var(--teal-mist)] px-3 py-1 text-[11px] font-semibold text-[var(--teal-deep)]">
            {item.result}
          </div>
        )}
        <div className="text-sm font-bold text-[var(--ink-obsidian)]">{item.author}</div>
        <div className="text-xs text-[var(--ink-slate)]">
          {item.role}, {item.company}
        </div>
      </div>
    </blockquote>
  );
}

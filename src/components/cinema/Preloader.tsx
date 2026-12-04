"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

/**
 * Cinematic, futuristic boot veil shown only while live CMS data resolves.
 * Brand-neutral (no demo names/photos) to honor the "no flash of default data"
 * rule. Real animated progress + pointer parallax + a smooth curtain-lift exit
 * so it feels fast, alive and never "stuck". A safety cap guarantees it always
 * dismisses even if the network hangs.
 */

const STATUS_LINES = [
  "Initializing studio",
  "Loading projects",
  "Calibrating pixels",
  "Composing layout",
  "Warming up the canvas",
];

const MIN_DISPLAY_MS = 520; // brief, intentional flourish — never a long wait
const MAX_WAIT_MS = 5200; // hard safety cap so visitors are never stuck
const RING_R = 88;
const RING_C = 2 * Math.PI * RING_R;

export function Preloader({
  ready,
  onDone,
}: {
  ready: boolean;
  onDone: () => void;
}) {
  const reduced = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);
  const [exiting, setExiting] = useState(false);

  const readyRef = useRef(ready);
  readyRef.current = ready;
  const progressRef = useRef(0);
  const startRef = useRef(0);
  const exitScheduled = useRef(false);

  // Pointer-reactive parallax (stays centered when reduced-motion is on).
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 16, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 90, damping: 16, mass: 0.4 });
  const markX = useTransform(sx, [-1, 1], [-14, 14]);
  const markY = useTransform(sy, [-1, 1], [-14, 14]);
  const glowX = useTransform(sx, [-1, 1], [28, -28]);
  const glowY = useTransform(sy, [-1, 1], [28, -28]);
  const gridX = useTransform(sx, [-1, 1], [9, -9]);
  const gridY = useTransform(sy, [-1, 1], [9, -9]);

  // Smooth simulated progress: races toward ~92% while loading, snaps to 100%
  // the moment live data is ready, then triggers the exit.
  useEffect(() => {
    startRef.current = Date.now();
    let raf = 0;
    const tick = () => {
      const isReady = readyRef.current;
      const target = isReady ? 100 : 92;
      const speed = isReady ? 0.18 : 0.08;
      progressRef.current += (target - progressRef.current) * speed;
      if (isReady && progressRef.current > 99.4) progressRef.current = 100;
      setProgress(progressRef.current);
      if (progressRef.current < 100) {
        raf = requestAnimationFrame(tick);
      } else if (!exitScheduled.current) {
        exitScheduled.current = true;
        const elapsed = Date.now() - startRef.current;
        const wait = Math.max(0, MIN_DISPLAY_MS - elapsed);
        window.setTimeout(() => setExiting(true), wait);
      }
    };
    raf = requestAnimationFrame(tick);
    const safety = window.setTimeout(() => setExiting(true), MAX_WAIT_MS);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(safety);
    };
  }, []);

  // Cycle the boot status readout while loading.
  useEffect(() => {
    if (exiting) return;
    const id = window.setInterval(
      () => setStatusIndex((i) => (i + 1) % STATUS_LINES.length),
      470
    );
    return () => window.clearInterval(id);
  }, [exiting]);

  const handlePointer = (e: React.PointerEvent) => {
    if (reduced) return;
    mx.set((e.clientX / window.innerWidth - 0.5) * 2);
    my.set((e.clientY / window.innerHeight - 0.5) * 2);
  };

  const pct = Math.round(progress);
  const statusText = exiting || pct >= 100 ? "Ready" : STATUS_LINES[statusIndex];
  const dashOffset = RING_C * (1 - Math.min(progress, 100) / 100);

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      onPointerMove={handlePointer}
      initial={false}
      animate={exiting ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: reduced ? 0 : 0.62, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => {
        if (exiting) onDone();
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[var(--bg-alabaster)]"
      style={{ touchAction: "none" }}
    >
      {/* Ambient neon glows (parallax) */}
      <motion.div
        aria-hidden
        style={{ x: glowX, y: glowY }}
        className="pl-glow pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-[var(--neon-teal)]/20 blur-[100px]"
      />
      <motion.div
        aria-hidden
        style={{ x: glowX, y: glowY }}
        className="pl-glow pointer-events-none absolute -bottom-32 -left-32 h-[420px] w-[420px] rounded-full bg-[var(--neon-orange)]/16 blur-[100px]"
      />

      {/* Perspective dot/grid field (parallax) */}
      <motion.div
        aria-hidden
        style={{ x: gridX, y: gridY }}
        className="pl-grid pointer-events-none absolute inset-0 opacity-60"
      />

      {/* HUD scanline */}
      <div
        aria-hidden
        className="pl-scan pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--neon-teal)]/70 to-transparent"
      />

      {/* Viewfinder corner brackets */}
      <div aria-hidden className="pl-bracket pointer-events-none absolute left-5 top-5 h-6 w-6 rounded-tl-md border-l-2 border-t-2 border-[var(--teal-deep)]/45" />
      <div aria-hidden className="pl-bracket pointer-events-none absolute right-5 top-5 h-6 w-6 rounded-tr-md border-r-2 border-t-2 border-[var(--orange-lacquer)]/45" />
      <div aria-hidden className="pl-bracket pointer-events-none absolute bottom-5 left-5 h-6 w-6 rounded-bl-md border-b-2 border-l-2 border-[var(--orange-lacquer)]/45" />
      <div aria-hidden className="pl-bracket pointer-events-none absolute bottom-5 right-5 h-6 w-6 rounded-br-md border-b-2 border-r-2 border-[var(--teal-deep)]/45" />

      {/* Center stack */}
      <motion.div
        animate={
          exiting
            ? { opacity: 0, scale: 0.9, filter: "blur(5px)" }
            : { opacity: 1, scale: 1, filter: "blur(0px)" }
        }
        transition={{ duration: reduced ? 0 : 0.32, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center px-6"
      >
        {/* Orbiting mark + progress ring (parallax) */}
        <motion.div
          style={{ x: markX, y: markY }}
          className="relative h-44 w-44 sm:h-48 sm:w-48"
        >
          <div className="pl-spin-rev absolute -inset-3 rounded-full border border-dashed border-[var(--border-mineral)]" />
          <div className="pl-spin absolute inset-0">
            <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[var(--neon-teal)] shadow-[0_0_12px_var(--neon-teal)]" />
            <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[var(--neon-orange)] shadow-[0_0_12px_var(--neon-orange)]" />
          </div>
          <div className="pl-spin-fast absolute inset-2">
            <span className="absolute left-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[var(--teal-deep)]/70" />
          </div>

          <svg viewBox="0 0 192 192" className="absolute inset-0 h-full w-full -rotate-90">
            <defs>
              <linearGradient id="pl-ring" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--neon-teal)" />
                <stop offset="100%" stopColor="var(--neon-orange)" />
              </linearGradient>
            </defs>
            <circle cx="96" cy="96" r={RING_R} fill="none" stroke="var(--border-mineral)" strokeWidth="3" />
            <circle
              cx="96"
              cy="96"
              r={RING_R}
              fill="none"
              stroke="url(#pl-ring)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray={RING_C}
              strokeDashoffset={dashOffset}
            />
          </svg>

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="pl-breathe dichroic-ring porcelain-glass flex h-24 w-24 items-center justify-center rounded-[26px] shadow-[0_16px_40px_-18px_rgba(15,23,26,0.3)]">
              <span className="bg-gradient-to-br from-[var(--teal-deep)] to-[var(--orange-lacquer)] bg-clip-text font-mono text-3xl font-bold text-transparent">
                &lt;/&gt;
              </span>
            </div>
          </div>
        </motion.div>

        {/* Brand-neutral wordmark */}
        <div className="mt-8 flex flex-col items-center gap-1.5">
          <div className="font-mono-label text-[var(--teal-deep)]">Portfolio</div>
          <div className="font-editorial text-2xl italic text-[var(--ink-obsidian)]">
            crafting the experience
          </div>
        </div>

        {/* Progress bar with shimmer */}
        <div className="mt-6 h-1.5 w-56 overflow-hidden rounded-full bg-[var(--border-mineral)] sm:w-64">
          <div
            className="relative h-full overflow-hidden rounded-full bg-gradient-to-r from-[var(--neon-teal)] to-[var(--neon-orange)]"
            style={{ width: `${progress}%` }}
          >
            <span className="pl-shimmer absolute inset-0 bg-gradient-to-r from-transparent via-white/70 to-transparent" />
          </div>
        </div>

        {/* Status readout + percentage */}
        <div className="mt-3 flex w-56 items-center justify-between font-mono text-[11px] text-[var(--ink-slate)] sm:w-64">
          <span className="inline-flex items-center gap-1.5">
            <span className="pl-blink h-1.5 w-1.5 rounded-full bg-[var(--neon-teal)]" />
            {statusText}
          </span>
          <span className="font-semibold tabular-nums text-[var(--ink-obsidian)]">{pct}%</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

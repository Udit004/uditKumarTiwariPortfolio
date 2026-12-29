"use client";

import React, { useEffect, useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Tactile sticky-note availability badge pinned to the hero section.
 * Lifecycle:
 *  1. Starts straight (0deg) on initial page open.
 *  2. Settles into a natural tilt (-2.5deg) after a short pause.
 *  3. Detaches from the push-pin and falls down when the hero section scrolls out.
 */
export default function AvailabilityStickyNote({
  label = "Available for Opportunities",
  sectionRef,
  tiltDelayMs = 1100,
  className = "",
}) {
  const prefersReducedMotion = useReducedMotion();
  const grainId = useId();
  const [isTilted, setIsTilted] = useState(false);
  const [hasFallen, setHasFallen] = useState(false);

  // Settle from straight -> tilted shortly after page load
  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setTimeout(() => {
      setIsTilted(true);
    }, tiltDelayMs);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion, tiltDelayMs]);

  // Fall down when the hero section nears its end on scroll; re-attach if scrolled back
  useEffect(() => {
    if (prefersReducedMotion) return;

    const getSection = () =>
      sectionRef?.current || document.getElementById("home");

    let rafId = null;
    const checkScroll = () => {
      rafId = null;
      const section = getSection();
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      setHasFallen((prev) => {
        if (!prev && (rect.top <= -70 || rect.bottom <= vh * 0.88)) return true;
        if (prev && rect.top > -25 && rect.bottom > vh * 0.92) return false;
        return prev;
      });
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(checkScroll);
    };

    checkScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion, sectionRef]);

  const noteAnimate = prefersReducedMotion
    ? { rotate: -2.5, x: 0, y: 0, opacity: 1 }
    : hasFallen
      ? { rotate: 18, x: 16, y: 240, opacity: 0 }
      : isTilted
        ? { rotate: -2.5, x: 0, y: 0, opacity: 1 }
        : { rotate: 0, x: 0, y: 0, opacity: 1 };

  const noteTransition = hasFallen
    ? { duration: 0.75, ease: [0.4, 0, 0.85, 0.6] }
    : { type: "spring", stiffness: 160, damping: 14, mass: 0.9 };

  return (
    <div className={`relative inline-block mt-2 mb-6 select-none ${className}`}>
      {/* Realistic 3D Push-Pin stays anchored at top center when the note falls */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2.5 left-1/2 z-20 -translate-x-1/2 flex flex-col items-center"
      >
        {/* Pinhead */}
        <div className="relative h-3.5 w-3.5 rounded-full bg-gradient-to-br from-fuchsia-300 via-purple-500 to-purple-900 shadow-[0_3px_5px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.65)] ring-1 ring-purple-950/40">
          <span className="absolute top-0.5 left-1 h-1 w-1 rounded-full bg-white/80" />
        </div>
        {/* Pin shadow cast onto the paper (fades once paper falls) */}
        <motion.div
          animate={{ opacity: hasFallen ? 0 : 1 }}
          transition={{ duration: 0.25 }}
          className="-mt-0.5 h-1.5 w-2 rounded-full bg-black/35 blur-[1.5px]"
        />
      </div>

      {/* Animated Sticky Note Paper */}
      <motion.div
        initial={prefersReducedMotion ? false : { rotate: 0, x: 0, y: 0, opacity: 1 }}
        animate={noteAnimate}
        whileHover={
          prefersReducedMotion || hasFallen
            ? undefined
            : { rotate: -0.8, y: -2, scale: 1.02 }
        }
        transition={noteTransition}
        style={{ transformOrigin: "top center" }}
        className="relative"
      >
        {/* Subtle curled-corner shadow beneath the lifted bottom-right edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1 right-1 left-3 h-3 rounded-sm bg-black/60 blur-[5px] rotate-[1.8deg]"
        />

        {/* Sticky Note Paper Body */}
        <div className="relative inline-flex items-center overflow-hidden rounded-[3px] border border-purple-300/60 bg-gradient-to-br from-[#f6f1fc] via-[#ece3fa] to-[#dfd2f6] px-5 py-2.5 pt-3.5 shadow-[0_14px_28px_-6px_rgba(0,0,0,0.85),0_3px_8px_rgba(0,0,0,0.45)]">
          {/* Matte paper fiber grain (matches SpecializationCalendar) */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.16] mix-blend-multiply"
          >
            <filter id={grainId}>
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.85"
                numOctaves="3"
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter={`url(#${grainId})`} />
          </svg>

          {/* Top adhesive strip */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-2.5 bg-gradient-to-b from-purple-300/35 to-transparent border-b border-purple-900/10"
          />

          {/* Subtle paper highlight & edge shading */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),inset_0_0_12px_rgba(88,28,135,0.12)]"
          />

          {/* Handwritten-style label */}
          <span
            style={{ fontFamily: "var(--font-caveat), cursive" }}
            className="relative z-10 text-lg sm:text-xl font-bold leading-none tracking-wide text-[#1e152a] whitespace-nowrap"
          >
            {label}
          </span>
        </div>
      </motion.div>
    </div>
  );
}

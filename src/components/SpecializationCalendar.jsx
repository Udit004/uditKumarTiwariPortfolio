"use client";

import React, { useEffect, useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export const DEFAULT_SPECIALIZATIONS = [
  "Full Stack Developer",
  "Frontend Specialist",
  "AI Application Developer",
  "Backend Developer",
];

const RING_COUNT = 8;

/**
 * Minimal standalone desk-calendar page-flip component.
 * Uses matte paper grain, crisp paper corners, a perforated top tear line,
 * spiral binder rings, and a slow 3D top-hinged page-turn animation.
 */
export default function SpecializationCalendar({
  items = DEFAULT_SPECIALIZATIONS,
  intervalMs = 4200,
  className = "",
}) {
  const [index, setIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const grainId = useId();

  const total = items.length;
  const nextIndex = (index + 1) % total;

  useEffect(() => {
    if (prefersReducedMotion || total <= 1) return;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [intervalMs, prefersReducedMotion, total]);

  const currentText = items[index] || "";
  const nextText = items[nextIndex] || "";

  const PaperSurface = ({ text, filterSuffix }) => (
    <>
      {/* Matte paper fiber grain */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.22] mix-blend-multiply rounded-[4px]"
      >
        <filter id={`${grainId}-${filterSuffix}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${grainId}-${filterSuffix})`} />
      </svg>

      {/* Subtle aged-paper edge shading */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[4px] shadow-[inset_0_0_14px_rgba(120,100,70,0.16)]"
      />

      {/* Perforated tear-off seam beneath the spiral rings */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 top-2.5 border-b border-dashed border-stone-400/55"
      />

      <span
        style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
        className="relative z-10 text-lg sm:text-xl md:text-2xl italic tracking-wide text-[#1f1916] whitespace-nowrap"
      >
        {text}
      </span>
    </>
  );

  return (
    <div
      className={`relative inline-block mt-1 mb-6 select-none ${className}`}
      style={{ perspective: "1000px" }}
    >
      {/* Stacked paper sheets underneath */}
      <div
        aria-hidden="true"
        className="absolute inset-x-1.5 -bottom-1.5 h-3 rounded-b-[4px] border border-stone-500/40 bg-[#cbc0ae] shadow-md"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0.5 -bottom-0.5 h-3 rounded-b-[4px] border border-stone-400/50 bg-[#ddd3c2]"
      />

      {/* Calendar Stage */}
      <div
        className="relative min-w-[270px] sm:min-w-[340px] h-[56px] sm:h-[62px] rounded-[4px] bg-[#efe7d6] shadow-[0_18px_38px_-8px_rgba(0,0,0,0.88),0_2px_8px_rgba(0,0,0,0.5)]"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Top Spiral Binder Rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-2.5 inset-x-0 z-30 flex justify-between px-5 sm:px-7"
        >
          {Array.from({ length: RING_COUNT }).map((_, ring) => (
            <div key={ring} className="flex flex-col items-center">
              <div className="h-3.5 w-1.5 rounded-full bg-gradient-to-b from-stone-200 via-stone-400 to-stone-700 shadow-[0_2px_3px_rgba(0,0,0,0.65)] ring-1 ring-black/35" />
              <div className="-mt-1 h-1.5 w-2 rounded-full bg-[#1a1412] ring-1 ring-stone-500/40" />
            </div>
          ))}
        </div>

        {/* Screen-reader text */}
        <span className="sr-only">{currentText}</span>

        {/* Stationary Next Page waiting underneath */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-[4px] border border-stone-400/70 bg-gradient-to-b from-[#f3ecdc] to-[#e7decb] px-5 sm:px-6 pt-2 flex items-center"
        >
          <PaperSurface text={nextText} filterSuffix="next" />
        </div>

        {/* Active Page that flips UP over the top hinge */}
        <AnimatePresence initial={false}>
          <motion.div
            key={index}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { rotateX: 0, opacity: 1 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { rotateX: 0, opacity: 1 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : {
                    rotateX: 112,
                    opacity: 0,
                  }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.2 }
                : {
                    rotateX: { duration: 1.15, ease: [0.22, 0.8, 0.25, 1] },
                    opacity: { duration: 0.65, delay: 0.45, ease: "easeIn" },
                  }
            }
            style={{
              transformOrigin: "top center",
              backfaceVisibility: "hidden",
            }}
            className="absolute inset-0 z-10 rounded-[4px] border border-stone-400/80 bg-gradient-to-b from-[#f7f1e3] to-[#eae1cf] px-5 sm:px-6 pt-2 flex items-center shadow-[0_5px_12px_rgba(0,0,0,0.28)]"
          >
            <PaperSurface text={currentText} filterSuffix="curr" />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

/**
 * Glass shards that burst outward when the falling glass sticky note shatters.
 */
const GLASS_SHARDS = [
  {
    id: "s1",
    clip: "polygon(0% 0%, 55% 0%, 35% 60%, 0% 45%)",
    left: "4%",
    top: "0%",
    w: "44%",
    h: "58%",
    dx: -54,
    dy: 110,
    rot: -42,
    delay: 0.48,
  },
  {
    id: "s2",
    clip: "polygon(15% 0%, 85% 0%, 60% 65%, 5% 45%)",
    left: "38%",
    top: "0%",
    w: "38%",
    h: "55%",
    dx: 12,
    dy: 135,
    rot: 26,
    delay: 0.5,
  },
  {
    id: "s3",
    clip: "polygon(25% 0%, 100% 0%, 100% 55%, 45% 70%)",
    left: "62%",
    top: "0%",
    w: "38%",
    h: "60%",
    dx: 58,
    dy: 105,
    rot: 48,
    delay: 0.48,
  },
  {
    id: "s4",
    clip: "polygon(0% 35%, 48% 20%, 62% 100%, 0% 100%)",
    left: "0%",
    top: "40%",
    w: "46%",
    h: "60%",
    dx: -68,
    dy: 145,
    rot: -58,
    delay: 0.51,
  },
  {
    id: "s5",
    clip: "polygon(10% 15%, 75% 5%, 90% 100%, 20% 100%)",
    left: "32%",
    top: "42%",
    w: "42%",
    h: "58%",
    dx: -8,
    dy: 165,
    rot: 18,
    delay: 0.52,
  },
  {
    id: "s6",
    clip: "polygon(35% 15%, 100% 30%, 100% 100%, 20% 100%)",
    left: "58%",
    top: "40%",
    w: "42%",
    h: "60%",
    dx: 66,
    dy: 140,
    rot: 54,
    delay: 0.5,
  },
];

/**
 * Glass sticky-note availability badge pinned to the hero section.
 * Lifecycle:
 *  1. Starts straight (0deg) on initial page open with a frosted glass body.
 *  2. Settles into a natural tilt (-2.5deg) after a short pause.
 *  3. On scroll:
 *     a) Push-pin detaches and falls first.
 *     b) Glass note unhooks and falls behind the hero text below.
 *     c) Glass note shatters into flying glass shards.
 */
export default function AvailabilityStickyNote({
  label = "Available for Opportunities",
  sectionRef,
  tiltDelayMs = 1100,
  className = "",
}) {
  const [isTilted, setIsTilted] = useState(false);
  const [hasFallen, setHasFallen] = useState(false);

  // Settle from straight -> tilted shortly after page load
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsTilted(true);
    }, tiltDelayMs);
    return () => window.clearTimeout(timer);
  }, [tiltDelayMs]);

  // Fall down when the hero section nears its end on scroll; re-attach if scrolled back
  useEffect(() => {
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
  }, [sectionRef]);

  return (
    <div className={`relative z-0 inline-block mt-2 mb-6 select-none ${className}`}>
      {/* 1. 3D Push-Pin: falls FIRST when scroll triggers */}
      <motion.div
        aria-hidden="true"
        initial={{ y: 0, x: 0, rotate: 0, opacity: 1 }}
        animate={
          hasFallen
            ? { y: 175, x: 10, rotate: 42, opacity: 0 }
            : { y: 0, x: 0, rotate: 0, opacity: 1 }
        }
        transition={
          hasFallen
            ? { duration: 0.36, ease: [0.45, 0, 0.9, 0.6] }
            : { type: "spring", stiffness: 220, damping: 18 }
        }
        className="pointer-events-none absolute -top-2.5 left-1/2 z-20 -translate-x-1/2 flex flex-col items-center"
      >
        <div className="relative h-3.5 w-3.5 rounded-full bg-gradient-to-br from-fuchsia-300 via-purple-500 to-purple-900 shadow-[0_3px_5px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.65)] ring-1 ring-purple-950/40">
          <span className="absolute top-0.5 left-1 h-1 w-1 rounded-full bg-white/80" />
        </div>
        <motion.div
          animate={{ opacity: hasFallen ? 0 : 1 }}
          transition={{ duration: 0.15 }}
          className="-mt-0.5 h-1.5 w-2 rounded-full bg-black/40 blur-[1.5px]"
        />
      </motion.div>

      {/* 2. Frosted Glass Sticky Note: falls SECOND (after pin), then vanishes at shatter point */}
      <motion.div
        initial={{ rotate: 0, x: 0, y: 0, scale: 1, opacity: 1 }}
        animate={
          hasFallen
            ? { rotate: 9, x: 8, y: 210, scale: 0.97, opacity: 0 }
            : isTilted
              ? { rotate: -2.5, x: 0, y: 0, scale: 1, opacity: 1 }
              : { rotate: 0, x: 0, y: 0, scale: 1, opacity: 1 }
        }
        whileHover={
          hasFallen ? undefined : { rotate: -0.8, y: -2, scale: 1.02 }
        }
        transition={
          hasFallen
            ? {
                y: { delay: 0.15, duration: 0.36, ease: [0.45, 0, 0.85, 0.6] },
                rotate: { delay: 0.15, duration: 0.36, ease: "easeIn" },
                x: { delay: 0.15, duration: 0.36, ease: "easeIn" },
                scale: { delay: 0.15, duration: 0.36 },
                opacity: { delay: 0.46, duration: 0.08 },
              }
            : { type: "spring", stiffness: 160, damping: 14, mass: 0.9 }
        }
        style={{ transformOrigin: "top center" }}
        className="relative will-change-transform"
      >
        {/* Subtle depth shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1 right-1 left-3 h-3 rounded-sm bg-black/50 blur-[6px] rotate-[1.8deg]"
        />

        {/* Frosted Glass Note Body */}
        <div className="relative inline-flex items-center overflow-hidden rounded-lg border border-white/25 bg-gradient-to-br from-white/15 via-purple-300/12 to-white/5 px-5 py-2.5 pt-3.5 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.45),inset_0_-1px_0_rgba(255,255,255,0.08),0_14px_30px_-6px_rgba(0,0,0,0.75)]">
          {/* Specular glass sheen */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-white/25 to-transparent"
          />

          {/* Diagonal glass reflection */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-6 -top-4 h-20 w-16 rotate-[28deg] bg-gradient-to-r from-transparent via-white/15 to-transparent"
          />

          {/* Handwritten-style label */}
          <span
            style={{ fontFamily: "var(--font-caveat), cursive" }}
            className="relative z-10 text-lg sm:text-xl font-bold leading-none tracking-wide text-white/95 drop-shadow-[0_1px_6px_rgba(168,85,247,0.45)] whitespace-nowrap"
          >
            {label}
          </span>
        </div>
      </motion.div>

      {/* 3. Glass Shatter Shards: burst outward & downward at the end of the fall */}
      {hasFallen && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ top: "210px", left: "8px" }}
        >
          {/* Brief impact glint */}
          <motion.div
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: [0.4, 1.35, 1.6], opacity: [0, 0.75, 0] }}
            transition={{ delay: 0.46, duration: 0.25, ease: "easeOut" }}
            className="absolute inset-0 rounded-lg bg-gradient-to-r from-purple-300/40 via-white/50 to-cyan-300/40 blur-md"
          />

          {GLASS_SHARDS.map((shard) => (
            <motion.div
              key={shard.id}
              initial={{ x: 0, y: 0, rotate: 0, scale: 1, opacity: 0 }}
              animate={{
                x: shard.dx,
                y: shard.dy,
                rotate: shard.rot,
                scale: 0.7,
                opacity: [0, 0.95, 0],
              }}
              transition={{
                delay: shard.delay,
                duration: 0.55,
                ease: [0.22, 0.61, 0.36, 1],
              }}
              style={{
                left: shard.left,
                top: shard.top,
                width: shard.w,
                height: shard.h,
                clipPath: shard.clip,
              }}
              className="absolute border border-white/40 bg-gradient-to-br from-white/30 via-purple-200/20 to-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] will-change-transform"
            />
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * 60fps GPU-composited sticky-deck parallax transition:
 * - Uses native CSS `position: sticky` with `top = min(0, vh - sectionHeight)`
 *   so every section scrolls naturally until its full content is visible,
 *   then STOPS cleanly at the bottom without GSAP `pin` height bugs.
 * - Differential parallax speeds while the next card enters:
 *   - Old section (`prevInner`) drifts downward (+140px), scales backward (0.90),
 *     tilts slightly back (`rotateX: 2.5`), and dims into darkness (`prevScrim`).
 *   - New section (`portalRef`) accelerates upward (+90px -> 0), leans slightly
 *     forward (`rotateX: -3.5 -> 0`), and lands bright on top.
 * - Pure GPU-composited properties (`y`, `scale`, `rotateX`, `scaleX`, `opacity`).
 */
const CARD_VARIANTS = {
  hero: {
    yFrom: 0,
    scaleFrom: 1,
    rotateXFrom: 0,
    origin: "50% 50%",
  },
  "center-bottom": {
    yFrom: 88,
    scaleFrom: 0.96,
    rotateXFrom: -3.5,
    origin: "50% 100%",
  },
  "corner-left": {
    yFrom: 84,
    scaleFrom: 0.96,
    rotateXFrom: -3.5,
    origin: "35% 100%",
  },
  "corner-right": {
    yFrom: 84,
    scaleFrom: 0.96,
    rotateXFrom: -3.5,
    origin: "65% 100%",
  },
  "frame-bottom": {
    yFrom: 96,
    scaleFrom: 0.95,
    rotateXFrom: -4,
    origin: "50% 100%",
  },
};

export default function SectionTransition({
  children,
  variant = "center-bottom",
  chapter = "",
  title = "",
  accent = "via-purple-400/80",
  zIndex = 1,
  isLast = false,
}) {
  const stageRef = useRef(null);
  const innerRef = useRef(null);
  const portalRef = useRef(null);
  const scrimRef = useRef(null);
  const beamRef = useRef(null);
  const glowRef = useRef(null);
  const badgeRef = useRef(null);

  const [stickyTop, setStickyTop] = useState(0);
  const [useNormalScroll, setUseNormalScroll] = useState(false);

  const isHero = variant === "hero";
  const cfg = CARD_VARIANTS[variant] || CARD_VARIANTS["center-bottom"];

  // Use normal native document-flow scrolling on mobile and tablet devices
  useEffect(() => {
    const checkViewport = () => {
      const isMobileOrTablet =
        window.innerWidth < 1024 ||
        window.matchMedia("(pointer: coarse)").matches;
      setUseNormalScroll(isMobileOrTablet);
    };

    checkViewport();
    window.addEventListener("resize", checkViewport, { passive: true });
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  // Keep native CSS sticky `top` synced to the section's live height so tall
  // sections scroll completely to their bottom before stopping (desktop only).
  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl || isLast || useNormalScroll) return;

    const updateStickyTop = () => {
      const vh = window.innerHeight || 900;
      const h = stageEl.offsetHeight || vh;
      const nextTop = Math.min(0, vh - h);
      setStickyTop(nextTop);
    };

    updateStickyTop();

    let ro = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(updateStickyTop);
      ro.observe(stageEl);
    }
    window.addEventListener("resize", updateStickyTop, { passive: true });
    window.addEventListener("portfolio:section-mounted", updateStickyTop);

    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener("resize", updateStickyTop);
      window.removeEventListener("portfolio:section-mounted", updateStickyTop);
    };
  }, [isLast, useNormalScroll]);

  // Differential GPU parallax between the stuck old section and incoming new card (desktop only)
  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl || isHero || useNormalScroll) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const prevStage = stageEl.previousElementSibling;
    const prevInner = prevStage?.querySelector("[data-section-inner]");
    const prevScrim = prevStage?.querySelector("[data-section-scrim]");

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageEl,
          start: "top bottom",
          end: isLast ? "top 18%" : "top top",
          scrub: 0.45,
          invalidateOnRefresh: true,
        },
      });

      // 1. New section: faster upward parallax, leaning slightly forward & bright
      if (portalRef.current) {
        tl.fromTo(
          portalRef.current,
          {
            transformPerspective: 1200,
            y: cfg.yFrom,
            scale: cfg.scaleFrom,
            rotateX: cfg.rotateXFrom,
            force3D: true,
          },
          {
            transformPerspective: 1200,
            y: 0,
            scale: 1,
            rotateX: 0,
            ease: "power2.out",
            force3D: true,
          },
          0
        );
      }

      // 2. Old section (stopped by sticky): drifts downward & backward into darkness
      if (prevScrim) {
        tl.fromTo(
          prevScrim,
          { opacity: 0 },
          { opacity: 0.82, ease: "none" },
          0
        );
      }

      if (prevInner) {
        tl.fromTo(
          prevInner,
          {
            transformPerspective: 1200,
            y: 0,
            scale: 1,
            rotateX: 0,
            force3D: true,
          },
          {
            transformPerspective: 1200,
            y: 140,
            scale: 0.9,
            rotateX: 2.5,
            ease: "none",
            force3D: true,
          },
          0
        );
      }

      // 3. Chapter horizon beam & badge
      if (beamRef.current) {
        tl.fromTo(
          beamRef.current,
          { scaleX: 0, opacity: 0, force3D: true },
          { scaleX: 1, opacity: 0.9, ease: "power2.out", force3D: true },
          0.1
        );
      }
      if (glowRef.current) {
        tl.fromTo(
          glowRef.current,
          { scaleX: 0, opacity: 0, force3D: true },
          { scaleX: 1, opacity: 0.5, ease: "power2.out", force3D: true },
          0.1
        );
      }
      if (badgeRef.current) {
        tl.fromTo(
          badgeRef.current,
          { y: 12, opacity: 0, force3D: true },
          { y: 0, opacity: 0.95, ease: "power2.out", force3D: true },
          0.15
        );
      }
    }, stageEl);

    let refreshRaf = null;
    const handleRefresh = () => {
      if (refreshRaf) cancelAnimationFrame(refreshRaf);
      refreshRaf = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };
    window.addEventListener("portfolio:section-mounted", handleRefresh);

    let resizeObserver = null;
    if (typeof ResizeObserver !== "undefined" && prevStage) {
      resizeObserver = new ResizeObserver(handleRefresh);
      resizeObserver.observe(prevStage);
    }

    return () => {
      if (refreshRaf) cancelAnimationFrame(refreshRaf);
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener("portfolio:section-mounted", handleRefresh);
      ctx.revert();
    };
  }, [isHero, isLast, useNormalScroll, cfg.rotateXFrom, cfg.scaleFrom, cfg.yFrom]);

  return (
    <div
      ref={stageRef}
      data-section-stage={variant}
      style={{
        zIndex,
        position: isLast || useNormalScroll ? "relative" : "sticky",
        top: isLast || useNormalScroll ? undefined : `${stickyTop}px`,
      }}
      className="min-h-screen overflow-x-clip"
    >
      {/* Inner wrapper for outgoing downward/backward parallax */}
      <div
        ref={innerRef}
        data-section-inner
        className={`relative min-h-screen origin-center ${
          useNormalScroll ? "" : "will-change-transform"
        }`}
      >
        {/* Outgoing dark scrim: darkens old section as new card covers it */}
        <div
          ref={scrimRef}
          data-section-scrim
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 bg-[#030108] opacity-0"
        />

        {/* Incoming card container */}
        <div
          ref={portalRef}
          style={{ transformOrigin: cfg.origin }}
          className={`relative z-10 min-h-screen ${
            useNormalScroll ? "" : "will-change-transform"
          } ${
            isHero
              ? ""
              : "bg-[#05020d] pb-16 rounded-t-3xl border-t border-white/15 shadow-[0_-24px_60px_rgba(0,0,0,0.85)]"
          }`}
        >
          {/* Luminous Chapter Horizon Seam */}
          {!isHero && (chapter || title) && (
            <div
              aria-hidden="true"
              className="pointer-events-none relative z-20 mx-auto max-w-7xl px-6"
            >
              <div className="relative flex items-center justify-center py-1">
                <div
                  ref={beamRef}
                  className={`h-px w-full origin-center bg-gradient-to-r from-transparent ${accent} to-transparent`}
                />
                <div
                  ref={glowRef}
                  className={`absolute h-3 w-2/3 origin-center bg-gradient-to-r from-transparent ${accent} to-transparent opacity-45 blur-md`}
                />
                <div
                  ref={badgeRef}
                  className="absolute inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#080414]/95 px-3.5 py-1 shadow-[0_0_24px_rgba(168,85,247,0.28)]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-purple-400 shadow-[0_0_8px_rgba(192,132,252,0.9)]" />
                  <span className="font-mono text-[10px] font-medium tracking-[0.22em] text-gray-300 uppercase">
                    {chapter ? `${chapter} // ` : ""}
                    <span className="text-white">{title}</span>
                  </span>
                </div>
              </div>
            </div>
          )}

          {children}
        </div>
      </div>
    </div>
  );
}

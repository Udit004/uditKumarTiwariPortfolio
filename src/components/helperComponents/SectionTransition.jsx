"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Corner & center-bottom portal configurations for GSAP ScrollTrigger.
 * - When a section's bottom hits the bottom of the viewport, it pins in place.
 * - The next section (higher z-index) expands from a corner or center-bottom
 *   directly on top of the pinned previous section, never over a blank background.
 */
const ORIGIN_VARIANTS = {
  hero: {
    clipFrom: "circle(150% at 50% 50%)",
    clipTo: "circle(150% at 50% 50%)",
    scaleFrom: 1,
    yFrom: 0,
    origin: "50% 50%",
  },
  "center-bottom": {
    clipFrom: "circle(4vmax at 50% 100vh)",
    clipTo: "circle(125vmax at 50% 100vh)",
    scaleFrom: 0.94,
    yFrom: 36,
    origin: "50% 100vh",
  },
  "corner-left": {
    clipFrom: "circle(4vmax at 0% 100vh)",
    clipTo: "circle(145vmax at 0% 100vh)",
    scaleFrom: 0.94,
    yFrom: 32,
    origin: "0% 100vh",
  },
  "corner-right": {
    clipFrom: "circle(4vmax at 100% 100vh)",
    clipTo: "circle(145vmax at 100% 100vh)",
    scaleFrom: 0.94,
    yFrom: 32,
    origin: "100% 100vh",
  },
  "frame-bottom": {
    clipFrom: "inset(65% 32% 0% 32% round 44px)",
    clipTo: "inset(0% 0% 0% 0% round 0px)",
    scaleFrom: 0.94,
    yFrom: 44,
    origin: "50% 100vh",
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

  const isHero = variant === "hero";
  const cfg = ORIGIN_VARIANTS[variant] || ORIGIN_VARIANTS["center-bottom"];

  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl || isHero) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const isMobile = window.innerWidth < 768;
    const prevStage = stageEl.previousElementSibling;
    const prevInner = prevStage?.querySelector("[data-section-inner]");
    const prevScrim = prevStage?.querySelector("[data-section-scrim]");

    const ctx = gsap.context(() => {
      // 1. Pin previous section when its bottom hits the bottom of the viewport,
      //    for 100vh of scroll while the new section expands over it.
      if (prevStage && !isMobile) {
        ScrollTrigger.create({
          trigger: prevStage,
          start: "bottom bottom",
          end: () => `+=${window.innerHeight}`,
          pin: true,
          pinSpacing: false,
          invalidateOnRefresh: true,
        });
      }

      // 2. Scrub incoming portal expansion + previous section dimming/scale
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageEl,
          start: "top bottom",
          end: isMobile ? "top 35%" : isLast ? "top 18%" : "top top",
          scrub: isMobile ? 0.9 : 1.8,
          invalidateOnRefresh: true,
        },
      });

      if (portalRef.current) {
        if (isMobile) {
          tl.fromTo(
            portalRef.current,
            { opacity: 0.85, y: 20 },
            { opacity: 1, y: 0, ease: "power2.out" },
            0
          );
        } else {
          tl.fromTo(
            portalRef.current,
            {
              clipPath: cfg.clipFrom,
              scale: cfg.scaleFrom,
              y: cfg.yFrom,
            },
            {
              clipPath: cfg.clipTo,
              scale: 1,
              y: 0,
              ease: "power3.in",
            },
            0
          );
        }
      }

      if (prevScrim && !isMobile) {
        tl.fromTo(
          prevScrim,
          { opacity: 0 },
          { opacity: 0.72, ease: "power1.inOut" },
          0
        );
      }

      if (prevInner && !isMobile) {
        tl.fromTo(
          prevInner,
          { scale: 1 },
          { scale: 0.94, ease: "power1.inOut" },
          0
        );
      }

      // 3. Chapter horizon beam & badge
      if (beamRef.current) {
        tl.fromTo(
          beamRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 0.85, ease: "power2.out" },
          0.15
        );
      }
      if (glowRef.current) {
        tl.fromTo(
          glowRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 0.45, ease: "power2.out" },
          0.15
        );
      }
      if (badgeRef.current) {
        tl.fromTo(
          badgeRef.current,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 0.9, ease: "power2.out" },
          0.2
        );
      }
    }, stageEl);

    const handleRefresh = () => {
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    window.addEventListener("portfolio:section-mounted", handleRefresh);

    return () => {
      window.removeEventListener("portfolio:section-mounted", handleRefresh);
      ctx.revert();
    };
  }, [isHero, isLast, cfg.clipFrom, cfg.clipTo, cfg.scaleFrom, cfg.yFrom]);

  return (
    <div
      ref={stageRef}
      data-section-stage={variant}
      style={{ zIndex }}
      className="relative min-h-screen overflow-x-clip"
    >
      {/* Inner wrapper for outgoing scale */}
      <div
        ref={innerRef}
        data-section-inner
        className="relative min-h-screen will-change-transform origin-center"
      >
        {/* Outgoing dark scrim: starts at opacity 0, only darkens when next section covers it */}
        <div
          ref={scrimRef}
          data-section-scrim
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 bg-[#030108] opacity-0"
        />

        {/* Incoming portal container */}
        <div
          ref={portalRef}
          style={{ transformOrigin: cfg.origin }}
          className={`relative z-10 min-h-screen ${isHero ? "" : "bg-[#05020d]"} will-change-transform`}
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
                  className="absolute inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#080414]/90 px-3.5 py-1 shadow-[0_0_24px_rgba(168,85,247,0.28)] backdrop-blur-md"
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

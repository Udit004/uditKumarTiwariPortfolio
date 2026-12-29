"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Trophy,
  Landmark,
  Calendar,
  BarChart2,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";

function CertificateRow({
  cert,
  index,
  total,
  onOpenFullscreen,
  isMobile,
  prefersReducedMotion,
}) {
  const rowRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start 92%", "end 12%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.3,
    restDelta: 0.001,
  });

  const xDistance = isMobile ? 40 : 120;

  // Image enters from left (-xDistance -> 0), holds, then exits upward
  const imageX = useTransform(
    smoothProgress,
    [0, 0.32, 0.68, 1],
    [-xDistance, 0, 0, 0]
  );
  const imageY = useTransform(
    smoothProgress,
    [0, 0.32, 0.68, 1],
    [16, 0, 0, -90]
  );
  const imageScale = useTransform(
    smoothProgress,
    [0, 0.32, 0.68, 1],
    [0.92, 1, 1, 0.95]
  );

  // Text enters from right (+xDistance -> 0), holds, then exits upward slightly faster for parallax
  const textX = useTransform(
    smoothProgress,
    [0, 0.32, 0.68, 1],
    [xDistance, 0, 0, 0]
  );
  const textY = useTransform(
    smoothProgress,
    [0, 0.32, 0.68, 1],
    [24, 0, 0, -110]
  );

  const opacity = useTransform(
    smoothProgress,
    [0, 0.22, 0.72, 1],
    [0, 1, 1, 0]
  );

  return (
    <div
      ref={rowRef}
      className="relative py-8 sm:py-12"
    >
      <motion.div
        style={prefersReducedMotion ? undefined : { opacity }}
        className="relative grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center"
      >
        {/* Left: Certificate Image (comes from left, disappears upward) */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  x: imageX,
                  y: imageY,
                  scale: imageScale,
                }
          }
          className="md:col-span-7 relative will-change-transform"
        >
          <div className="relative surface-card rounded-2xl p-3 sm:p-4 overflow-hidden group">
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -inset-16 bg-gradient-to-br ${cert.accent} blur-3xl opacity-25`}
            />

            <button
              type="button"
              onClick={() => onOpenFullscreen(index)}
              aria-label={`Expand ${cert.title}`}
              className="ios-glass-btn absolute top-5 right-5 z-20 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-gray-200 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              <Maximize2 size={16} aria-hidden="true" />
            </button>

            <div className="relative w-full h-[240px] sm:h-[320px] md:h-[360px]">
              <Image
                src={cert.image}
                alt={cert.title}
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-contain rounded-xl drop-shadow-[0_16px_40px_rgba(0,0,0,0.65)]"
                priority={index === 0}
              />
            </div>
          </div>
        </motion.div>

        {/* Right: Certificate Text (comes from right, disappears upward) */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  x: textX,
                  y: textY,
                }
          }
          className="md:col-span-5 flex flex-col will-change-transform"
        >
          <div className="font-mono text-xs text-purple-300/80 mb-3 tabular-nums">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug mb-4 [text-wrap:balance]">
            {cert.title}
          </h3>

          <div className="mb-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-200 text-xs sm:text-sm font-medium">
              <Trophy size={14} className="text-purple-300" aria-hidden="true" />
              {cert.category}
            </span>
          </div>

          <ul className="space-y-3 text-sm sm:text-base text-gray-300 mb-7">
            <li className="flex items-center gap-3">
              <Landmark size={17} className="text-gray-400 shrink-0" aria-hidden="true" />
              <span>{cert.issuer}</span>
            </li>
            <li className="flex items-center gap-3">
              <Calendar size={17} className="text-gray-400 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">{cert.date}</span>
            </li>
            {cert.highlight && (
              <li className="flex items-center gap-3">
                <BarChart2 size={17} className="text-gray-400 shrink-0" aria-hidden="true" />
                <span>{cert.highlight}</span>
              </li>
            )}
          </ul>

          <div>
            <a
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="ios-glass-btn-primary inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-white text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
            >
              View Credential
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

const CertificatesClient = ({ certificates }) => {
  const [fullscreenIndex, setFullscreenIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  const selectFullscreen = useCallback(
    (index) => {
      setFullscreenIndex((index + certificates.length) % certificates.length);
    },
    [certificates.length]
  );

  useEffect(() => {
    if (fullscreenIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setFullscreenIndex(null);
      } else if (e.key === "ArrowLeft") {
        selectFullscreen(fullscreenIndex - 1);
      } else if (e.key === "ArrowRight") {
        selectFullscreen(fullscreenIndex + 1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [fullscreenIndex, selectFullscreen]);

  const activeCert =
    fullscreenIndex !== null ? certificates[fullscreenIndex] : null;

  return (
    <>
      <div className="relative w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-x-clip">
        <div className="container mx-auto max-w-6xl w-full">
          {/* Consistent Section Header */}
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-purple-300/80 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] mb-3">
              Credentials
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              <span className="text-white">My </span>
              <span className="text-purple-300">Certificates</span>
            </h2>
          </div>

          {/* Scroll-driven certificate rows */}
          <div className="divide-y divide-white/10">
            {certificates.map((cert, index) => (
              <CertificateRow
                key={cert.id}
                cert={cert}
                index={index}
                total={certificates.length}
                onOpenFullscreen={setFullscreenIndex}
                isMobile={isMobile}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-8 overscroll-contain"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFullscreenIndex(null)}
          >
            <button
              type="button"
              onClick={() => setFullscreenIndex(null)}
              aria-label="Close fullscreen"
              className="ios-glass-btn absolute top-5 right-5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              <X size={20} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                selectFullscreen(fullscreenIndex - 1);
              }}
              aria-label="Previous certificate"
              className="ios-glass-btn absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full flex items-center justify-center text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>

            <motion.div
              key={activeCert.id}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl h-[80vh]"
            >
              <Image
                src={activeCert.image}
                alt={activeCert.title}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                selectFullscreen(fullscreenIndex + 1);
              }}
              aria-label="Next certificate"
              className="ios-glass-btn absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full flex items-center justify-center text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CertificatesClient;

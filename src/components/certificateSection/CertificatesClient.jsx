"use client";
import React, { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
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

const CertificatesClient = ({ certificates }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const selectCertificate = useCallback(
    (index) => {
      setActiveIndex((index + certificates.length) % certificates.length);
    },
    [certificates.length]
  );

  useEffect(() => {
    if (!isFullscreen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsFullscreen(false);
      } else if (e.key === "ArrowLeft") {
        selectCertificate(activeIndex - 1);
      } else if (e.key === "ArrowRight") {
        selectCertificate(activeIndex + 1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isFullscreen, activeIndex, selectCertificate]);

  const activeCert = certificates[activeIndex];

  return (
    <>
      <div className="relative w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl w-full">
          {/* Consistent Section Header */}
          <div className="text-center mb-10 sm:mb-12">
            <p className="text-purple-300/80 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] mb-3">
              Credentials
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              <span className="text-white">My </span>
              <span className="text-purple-300">Certificates</span>
            </h2>
          </div>

          {/* Single Stage Card: Left Image Stage | Right Info Sidebar */}
          <div className="relative surface-card rounded-3xl overflow-hidden">
            {/* Subtle Dynamic Ambient Glow */}
            <div
              className={`pointer-events-none absolute -inset-24 bg-gradient-to-br ${activeCert.accent} blur-3xl opacity-25 transition-opacity duration-500`}
            />

            <div className="relative z-10 flex flex-col md:flex-row items-stretch">
              {/* ── LEFT STAGE (~63%): Certificate Image + Arrows + Dots ── */}
              <div className="relative w-full md:w-[63%] flex flex-col justify-between p-5 sm:p-7 md:p-8">
                {/* Image Stage with Prev/Next Arrows & Expand */}
                <div className="relative w-full h-[260px] sm:h-[340px] md:h-[390px] lg:h-[420px] flex items-center justify-center">
                  {/* Expand button (top-right of image stage) */}
                  <button
                    type="button"
                    onClick={() => setIsFullscreen(true)}
                    aria-label="Expand certificate image"
                    className="ios-glass-btn absolute top-0 right-0 z-20 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-gray-200 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                  >
                    <Maximize2 size={16} aria-hidden="true" />
                  </button>

                  {/* Left Arrow */}
                  <button
                    type="button"
                    onClick={() => selectCertificate(activeIndex - 1)}
                    aria-label="Previous certificate"
                    className="ios-glass-btn absolute left-0 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full flex items-center justify-center text-gray-200 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                  >
                    <ChevronLeft size={18} aria-hidden="true" />
                  </button>

                  {/* Certificate Image */}
                  <div className="relative w-full h-full px-12 sm:px-14">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeCert.id}
                        initial={{ opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.02 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="relative w-full h-full"
                      >
                        <Image
                          src={activeCert.image}
                          alt={activeCert.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 60vw"
                          className="object-contain rounded-xl drop-shadow-[0_16px_40px_rgba(0,0,0,0.65)]"
                          priority={activeIndex === 0}
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Right Arrow */}
                  <button
                    type="button"
                    onClick={() => selectCertificate(activeIndex + 1)}
                    aria-label="Next certificate"
                    className="ios-glass-btn absolute right-0 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full flex items-center justify-center text-gray-200 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                  >
                    <ChevronRight size={18} aria-hidden="true" />
                  </button>
                </div>

                {/* Bottom Pagination Dots (with 44px touch targets) */}
                <div className="flex items-center justify-center gap-1 mt-4" role="tablist" aria-label="Certificates">
                  {certificates.map((cert, idx) => (
                    <button
                      key={cert.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIndex}
                      onClick={() => selectCertificate(idx)}
                      aria-label={`Show ${cert.title}`}
                      className="min-w-[32px] min-h-[44px] flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 rounded-md"
                    >
                      <span
                        className={`block h-1.5 w-6 rounded-full origin-center transition-transform transition-colors duration-300 ${
                          idx === activeIndex
                            ? "scale-x-100 bg-purple-400"
                            : "scale-x-50 bg-white/30 hover:bg-white/55"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* ── RIGHT SIDEBAR (~37%): Concise Details + View Credential ── */}
              <div className="w-full md:w-[37%] p-6 sm:p-8 lg:p-10 border-t md:border-t-0 md:border-l border-white/10 flex flex-col justify-center bg-white/[0.015]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCert.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="flex flex-col"
                  >
                    <h3 className="text-xl sm:text-2xl lg:text-[1.65rem] font-bold text-white leading-snug mb-4">
                      {activeCert.title}
                    </h3>

                    <div className="mb-6">
                      <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-200 text-xs sm:text-sm font-medium">
                        <Trophy size={14} className="text-purple-300" aria-hidden="true" />
                        {activeCert.category}
                      </span>
                    </div>

                    <ul className="space-y-3.5 text-sm sm:text-base text-gray-300 mb-7">
                      <li className="flex items-center gap-3">
                        <Landmark size={17} className="text-gray-400 shrink-0" aria-hidden="true" />
                        <span>{activeCert.issuer}</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <Calendar size={17} className="text-gray-400 shrink-0" aria-hidden="true" />
                        <span>{activeCert.date}</span>
                      </li>
                      {activeCert.highlight && (
                        <li className="flex items-center gap-3">
                          <BarChart2 size={17} className="text-gray-400 shrink-0" aria-hidden="true" />
                          <span>{activeCert.highlight}</span>
                        </li>
                      )}
                    </ul>

                    <a
                      href={activeCert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ios-glass-btn-primary w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-white text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
                    >
                      View Credential
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-8 overscroll-contain"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsFullscreen(false)}
          >
            <button
              type="button"
              onClick={() => setIsFullscreen(false)}
              aria-label="Close fullscreen"
              className="ios-glass-btn absolute top-5 right-5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              <X size={20} aria-hidden="true" />
            </button>
            <motion.div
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
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CertificatesClient;

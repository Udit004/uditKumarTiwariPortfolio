"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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
  Sparkles,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const CertificatesClient = ({ certificates }) => {
  const triggerRef = useRef(null);
  const stRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const el = triggerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      stRef.current = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: () => `+=${window.innerHeight * 2.2}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: 0.4,
        onUpdate: (self) => {
          const count = certificates.length;
          const idx = Math.min(
            count - 1,
            Math.max(0, Math.floor(self.progress * count))
          );
          setActiveIndex((prev) => (prev !== idx ? idx : prev));
        },
      });
    }, el);

    // Keep ScrollTrigger pin offsets accurate when LazySections or Projects expand above
    let refreshTimer;
    let resizeObserver;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        if (refreshTimer) window.clearTimeout(refreshTimer);
        refreshTimer = window.setTimeout(() => {
          ScrollTrigger.refresh();
        }, 120);
      });
      resizeObserver.observe(document.body);
    }

    return () => {
      if (refreshTimer) window.clearTimeout(refreshTimer);
      if (resizeObserver) resizeObserver.disconnect();
      ctx.revert();
    };
  }, [certificates.length]);

  const scrollToCertificate = (index) => {
    const wrappedIndex =
      (index + certificates.length) % certificates.length;
    const st = stRef.current;
    if (!st) {
      setActiveIndex(wrappedIndex);
      return;
    }
    const targetProgress =
      certificates.length > 1 ? wrappedIndex / certificates.length + 0.04 : 0;
    const targetScroll =
      st.start + (st.end - st.start) * Math.min(0.95, targetProgress);
    window.scrollTo({
      top: targetScroll,
      behavior: "smooth",
    });
  };

  const activeCert = certificates[activeIndex];

  return (
    <>
      <div
        ref={triggerRef}
        className="relative min-h-screen w-full flex flex-col justify-center pt-16 pb-10 px-4 sm:px-6 lg:px-8"
      >
        <div className="container mx-auto max-w-6xl w-full">
          {/* Compact Section Header */}
          <div className="text-center mb-6 sm:mb-8">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/25 text-purple-300 text-xs font-medium mb-3">
              <Sparkles size={13} />
              CREDENTIALS
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
              <span className="text-white">My </span>
              <span className="bg-gradient-to-r from-purple-400 via-purple-300 to-cyan-300 bg-clip-text text-transparent">
                Certificates
              </span>
            </h2>
          </div>

          {/* Single Big Card: Left Image Stage | Right Info Sidebar */}
          <div className="relative">
            {/* 3D floating bottom shadow */}
            <div className="pointer-events-none absolute -bottom-6 inset-x-10 h-12 rounded-full bg-purple-950/70 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-3 inset-x-20 h-6 rounded-full bg-black/90 blur-xl" />

            {/* Sweeping border wrapper */}
            <div className="relative rounded-3xl p-[1.5px] shadow-[0_32px_80px_-12px_rgba(0,0,0,0.85),0_20px_45px_-15px_rgba(168,85,247,0.28)]">
              {/* Outer soft glow from 2 opposite clockwise sweeps */}
              <div className="pointer-events-none absolute inset-0 rounded-3xl overflow-hidden opacity-75 blur-md">
                <div
                  className="absolute left-1/2 top-1/2 h-[220%] w-[220%] -translate-x-1/2 -translate-y-1/2 animate-[spin_6s_linear_infinite]"
                  style={{
                    background:
                      "conic-gradient(from 0deg, transparent 0deg, transparent 60deg, rgba(168,85,247,0.9) 85deg, rgba(34,211,238,0.95) 95deg, transparent 120deg, transparent 240deg, rgba(236,72,153,0.9) 265deg, rgba(168,85,247,0.95) 275deg, transparent 300deg, transparent 360deg)",
                  }}
                />
              </div>

              {/* Crisp 1.5px border with 2 opposite clockwise rotating sweeps */}
              <div className="pointer-events-none absolute inset-0 rounded-3xl overflow-hidden bg-white/10">
                <div
                  className="absolute left-1/2 top-1/2 h-[220%] w-[220%] -translate-x-1/2 -translate-y-1/2 animate-[spin_6s_linear_infinite]"
                  style={{
                    background:
                      "conic-gradient(from 0deg, transparent 0deg, transparent 65deg, rgba(168,85,247,0.95) 88deg, rgba(34,211,238,1) 95deg, transparent 115deg, transparent 245deg, rgba(236,72,153,0.95) 268deg, rgba(168,85,247,1) 275deg, transparent 295deg, transparent 360deg)",
                  }}
                />
              </div>

              {/* Frosted glass inner surface */}
              <div
                className="relative rounded-[calc(1.5rem-1.5px)] bg-slate-950/85 backdrop-blur-2xl overflow-hidden"
                style={{
                  boxShadow:
                    "inset 0 1px 0 rgba(255,255,255,0.14), inset 0 -1px 0 rgba(255,255,255,0.04)",
                }}
              >
                {/* Subtle glass sheen */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.06] via-transparent to-transparent z-0" />

                {/* Subtle Dynamic Ambient Glow */}
                <div
                  className={`pointer-events-none absolute -inset-24 bg-gradient-to-br ${activeCert.accent} blur-3xl opacity-35 transition-all duration-700`}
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
                        className="absolute top-0 right-0 z-20 p-2 rounded-lg border border-white/15 bg-slate-900/80 text-gray-300 hover:text-white hover:border-purple-400/50 hover:bg-slate-800/90 transition cursor-pointer"
                      >
                        <Maximize2 size={15} />
                      </button>

                      {/* Left Arrow */}
                      <button
                        type="button"
                        onClick={() => scrollToCertificate(activeIndex - 1)}
                        aria-label="Previous certificate"
                        className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full border border-white/15 bg-slate-900/80 backdrop-blur-md flex items-center justify-center text-gray-300 hover:text-white hover:border-purple-400/50 hover:bg-purple-500/20 transition cursor-pointer"
                      >
                        <ChevronLeft size={18} />
                      </button>

                      {/* Certificate Image */}
                      <div className="relative w-full h-full px-11 sm:px-14">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={activeCert.id}
                            initial={{
                              opacity: 0,
                              scale: 0.97,
                            }}
                            animate={{
                              opacity: 1,
                              scale: 1,
                            }}
                            exit={{
                              opacity: 0,
                              scale: 1.02,
                            }}
                            transition={{ duration: 0.35, ease: "easeOut" }}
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
                        onClick={() => scrollToCertificate(activeIndex + 1)}
                        aria-label="Next certificate"
                        className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full border border-white/15 bg-slate-900/80 backdrop-blur-md flex items-center justify-center text-gray-300 hover:text-white hover:border-purple-400/50 hover:bg-purple-500/20 transition cursor-pointer"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </div>

                    {/* Bottom Pagination Dots */}
                    <div className="flex items-center justify-center gap-2 mt-5">
                      {certificates.map((cert, idx) => (
                        <button
                          key={cert.id}
                          type="button"
                          onClick={() => scrollToCertificate(idx)}
                          aria-label={`Show ${cert.title}`}
                          className={`h-1.5 w-6 rounded-full origin-center transition-transform transition-colors duration-300 cursor-pointer ${
                            idx === activeIndex
                              ? "scale-x-100 bg-purple-400"
                              : "scale-x-25 bg-white/30 hover:bg-white/55"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* ── RIGHT SIDEBAR (~37%): Concise Details + View Credential ── */}
                  <div className="w-full md:w-[37%] p-6 sm:p-8 lg:p-10 border-t md:border-t-0 md:border-l border-white/10 flex flex-col justify-center bg-white/[0.015]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeCert.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="flex flex-col"
                      >
                        <h3 className="text-xl sm:text-2xl lg:text-[1.65rem] font-bold text-white leading-snug mb-4">
                          {activeCert.title}
                        </h3>

                        <div className="mb-6">
                          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-200 text-xs sm:text-sm font-medium">
                            <Trophy size={14} className="text-purple-300" />
                            {activeCert.category}
                          </span>
                        </div>

                        <ul className="space-y-3.5 text-sm sm:text-base text-gray-300 mb-7">
                          <li className="flex items-center gap-3">
                            <Landmark
                              size={17}
                              className="text-gray-400 shrink-0"
                            />
                            <span>{activeCert.issuer}</span>
                          </li>
                          <li className="flex items-center gap-3">
                            <Calendar
                              size={17}
                              className="text-gray-400 shrink-0"
                            />
                            <span>{activeCert.date}</span>
                          </li>
                          {activeCert.highlight && (
                            <li className="flex items-center gap-3">
                              <BarChart2
                                size={17}
                                className="text-gray-400 shrink-0"
                              />
                              <span>{activeCert.highlight}</span>
                            </li>
                          )}
                        </ul>

                        <a
                          href={activeCert.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-purple-400/45 bg-purple-500/15 text-white text-sm font-semibold hover:bg-purple-500/25 hover:border-purple-300/70 transition shadow-[0_0_25px_rgba(168,85,247,0.18)]"
                        >
                          View Credential
                          <ArrowUpRight size={16} />
                        </a>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsFullscreen(false)}
          >
            <button
              type="button"
              onClick={() => setIsFullscreen(false)}
              aria-label="Close fullscreen"
              className="absolute top-5 right-5 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition cursor-pointer"
            >
              <X size={20} />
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

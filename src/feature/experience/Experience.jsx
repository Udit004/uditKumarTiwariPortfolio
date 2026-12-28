"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { experienceData } from "./experienceData";
import SectionHeader from "../../components/projectSection/SectionHeader";

const Experience = () => {
  const experiences = experienceData;
  const [openId, setOpenId] = useState(experiences[0]?.id ?? null);
  const [hoveredId, setHoveredId] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="experience"
      className="section-cosmic-bg relative min-h-screen flex items-center justify-center text-white px-4 sm:px-6 py-24 overflow-x-clip"
    >
      <div className="relative z-10 max-w-4xl w-full mx-auto">
        <SectionHeader
          eyebrow="CAREER"
          title="My"
          highlight="Experience"
          subtitle="Where I have worked and what I have built"
        />

        <div
          className="mt-12 border-t border-white/10"
          onMouseLeave={() => setHoveredId(null)}
        >
          {experiences.map((exp, index) => {
            const isOpen = openId === exp.id;
            const isHighlighted = hoveredId === exp.id || (hoveredId === null && isOpen);
            const panelId = `experience-panel-${exp.id}`;

            return (
              <motion.div
                key={exp.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => {
                  setHoveredId(exp.id);
                  setOpenId(exp.id);
                }}
                className="relative border-b border-white/10"
              >
                {/* Gliding left accent bar */}
                {isHighlighted && (
                  <motion.span
                    aria-hidden="true"
                    layoutId="experience-active-bar"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 360, damping: 32 }
                    }
                    className="absolute left-0 top-3 bottom-3 w-0.5 rounded-full bg-purple-400"
                  />
                )}

                <button
                  type="button"
                  onClick={() => toggleItem(exp.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full text-left py-6 sm:py-7 pl-4 sm:pl-6 pr-2 flex items-center justify-between gap-4 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#05020d] touch-manipulation"
                >
                  <div className="min-w-0">
                    <h3 className="text-lg sm:text-2xl font-semibold tracking-tight text-white [text-wrap:balance]">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm text-gray-400 truncate">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 sm:gap-6 shrink-0">
                    <span className="font-mono text-xs sm:text-sm text-gray-400 tabular-nums">
                      {exp.period}
                    </span>
                    <motion.span
                      aria-hidden="true"
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 320, damping: 24 }
                      }
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-gray-300"
                    >
                      <Plus className="w-4 h-4" />
                    </motion.span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      animate={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { height: "auto", opacity: 1 }
                      }
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.15 }
                          : {
                              height: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                              opacity: { duration: 0.25, ease: "easeOut" },
                            }
                      }
                      className="overflow-hidden"
                    >
                      <div className="pl-4 sm:pl-6 pr-4 pb-7 max-w-2xl">
                        <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-4">
                          {exp.description}
                        </p>

                        <ul className="space-y-2">
                          {exp.highlights.map((highlight, idx) => (
                            <motion.li
                              key={idx}
                              initial={
                                prefersReducedMotion
                                  ? false
                                  : { opacity: 0, x: -8 }
                              }
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                duration: 0.25,
                                delay: idx * 0.04,
                                ease: "easeOut",
                              }}
                              className="flex items-start gap-3 text-sm text-gray-400"
                            >
                              <span
                                aria-hidden="true"
                                className="text-purple-400/80 select-none"
                              >
                                —
                              </span>
                              <span className="leading-relaxed">{highlight}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;

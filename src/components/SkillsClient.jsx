"use client";
import React, { useState } from "react";
import Image from "next/image";

const SkillsClient = ({ coreStack = [], skillsData = {} }) => {
  const categories = ["All", ...Object.keys(skillsData)];
  const [activeCategory, setActiveCategory] = useState("All");

  const visibleEntries =
    activeCategory === "All"
      ? Object.entries(skillsData)
      : Object.entries(skillsData).filter(([name]) => name === activeCategory);

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* ── Core Daily Stack Focal Strip ── */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-purple-300/90">
            Core Daily Stack
          </p>
          <span className="text-xs text-gray-400">Primary production tools</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {coreStack.map((item) => (
            <div
              key={item.name}
              className="flex items-center gap-3 rounded-xl border border-purple-400/25 bg-purple-500/[0.07] px-3.5 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
            >
              <div className="w-8 h-8 rounded-lg bg-slate-900/90 border border-white/10 flex items-center justify-center shrink-0">
                <Image
                  src={item.icon}
                  alt={item.name}
                  width={20}
                  height={20}
                  className="w-5 h-5 object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">{item.name}</p>
                <p className="text-[11px] text-purple-200/75 truncate">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Category Filter Pills ── */}
      <div
        className="flex flex-wrap items-center justify-center gap-2.5"
        role="group"
        aria-label="Filter skills by category"
      >
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 ${
                isActive
                  ? "ios-glass-btn-primary text-white"
                  : "ios-glass-btn text-gray-200"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* ── 2×2 Bento Grid of Category Containers ── */}
      <div
        className={`group/grid grid gap-5 ${
          activeCategory === "All"
            ? "grid-cols-1 lg:grid-cols-2"
            : "grid-cols-1 max-w-3xl mx-auto"
        }`}
      >
        {visibleEntries.map(([category, data]) => (
          <div
            key={category}
            className="surface-card rounded-2xl p-5 sm:p-6 transition-[opacity,transform,border-color,background-color] duration-200 group-hover/grid:opacity-70 hover:!opacity-100"
          >
            {/* Category Header */}
            <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${data.color} p-0.5 shrink-0`}
                >
                  <div className="w-full h-full rounded-[10px] bg-slate-950/90 flex items-center justify-center">
                    <Image
                      src={data.icon}
                      alt=""
                      width={22}
                      height={22}
                      aria-hidden="true"
                      className="w-5 h-5 object-contain"
                    />
                  </div>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white">
                  {category}
                </h3>
              </div>

              <span className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-medium text-gray-300 tabular-nums">
                {data.skills.length} tools
              </span>
            </div>

            {/* Compact Scannable Skill Chips */}
            <div className="flex flex-wrap gap-2.5">
              {data.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="inline-flex items-center gap-2 rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 text-sm font-medium text-gray-200 transition-[border-color,background-color,color] duration-200 hover:border-purple-400/35 hover:bg-white/[0.08] hover:text-white"
                >
                  <Image
                    src={skill.icon}
                    alt=""
                    width={18}
                    height={18}
                    aria-hidden="true"
                    className="w-[18px] h-[18px] object-contain shrink-0"
                  />
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsClient;

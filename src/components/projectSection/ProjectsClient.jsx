"use client";
import { useState, useMemo, useRef } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import FeaturedProjectCard from "./FeaturedProjectCard";
import ProjectCard from "./ProjectCard";

const ProjectsClient = ({ projects, categories }) => {
  const [filter, setFilter] = useState("All");
  const gridRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ["start end", "end start"],
  });
  const centerColY = useTransform(scrollYProgress, [0, 1], [32, -32]);
  const sideColY = useTransform(scrollYProgress, [0, 1], [8, -8]);

  const { heroProject, gridProjects } = useMemo(() => {
    const filtered =
      filter === "All" ? projects : projects.filter((p) => p.category === filter);
    const heroIndex = filtered.findIndex((p) => p.featured);
    const hero = heroIndex !== -1 ? filtered[heroIndex] : null;
    const rest = hero ? filtered.filter((_, i) => i !== heroIndex) : filtered;
    return { heroProject: hero, gridProjects: rest };
  }, [filter, projects]);

  return (
    <>
      {/* Gliding Category Filter Bar */}
      <div className="flex flex-wrap justify-center gap-2.5 mb-12">
        {categories.map((category) => {
          const isActive = filter === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              className={`relative px-5 py-2.5 rounded-full text-sm font-medium cursor-pointer transition-colors duration-200 ${
                isActive ? "text-white" : "ios-glass-btn text-gray-300 hover:text-white"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="projects-active-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full ios-glass-btn-primary -z-0"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      {/* Featured Hero Project */}
      <AnimatePresence mode="wait">
        {heroProject && (
          <FeaturedProjectCard key={heroProject.id} project={heroProject} />
        )}
      </AnimatePresence>

      {/* FLIP Layout-Animated Project Grid with Multi-Speed Column Parallax */}
      <motion.div
        ref={gridRef}
        layout
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {gridProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              parallaxY={index % 3 === 1 ? centerColY : sideColY}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {gridProjects.length === 0 && !heroProject && (
        <p className="text-center text-gray-400 py-12">
          No projects in this category yet.
        </p>
      )}
    </>
  );
};

export default ProjectsClient;

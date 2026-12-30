"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Github, Download } from "lucide-react";
import TechBadge from "./TechBadge";

const ProjectCard = ({ project, index = 0, parallaxY }) => {
  const cardRef = useRef(null);
  const rafRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
    });
  };

  return (
    <motion.div
      style={parallaxY ? { y: parallaxY } : undefined}
      layout
      className="will-change-transform"
    >
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.94 }}
        viewport={{ once: true, amount: "some" }}
        transition={{
          duration: 0.48,
          delay: (index % 3) * 0.08,
          ease: [0.22, 1, 0.36, 1],
        }}
        onMouseMove={handleMouseMove}
        className="surface-card group relative h-full rounded-2xl overflow-hidden hover:-translate-y-1.5 will-change-transform"
      >
      {/* Pointer-tracking radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(168, 85, 247, 0.14), transparent 70%)",
        }}
      />

      {/* Top luminous accent edge on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-purple-400/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      <div className="relative aspect-video overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f0a1e]/70 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300"
        />
      </div>

      <div className="relative z-20 p-6">
        <span className="inline-block px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 text-xs font-medium border border-purple-500/20 mb-3">
          {project.category}
        </span>
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-100 transition-colors duration-200">
          {project.title}
        </h3>
        <p className="text-sm text-gray-400 leading-relaxed mb-4 line-clamp-3">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-5">
          {project.technologies.slice(0, 4).map((tech) => (
            <TechBadge key={tech} tech={tech} />
          ))}
          {project.technologies.length > 4 && (
            <span className="px-3 py-1 text-xs font-medium text-gray-400">
              +{project.technologies.length - 4} more
            </span>
          )}
        </div>
        <div className="flex gap-3">
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="ios-glass-btn-primary flex-1 justify-center inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-sm font-medium"
            >
              <ExternalLink size={14} /> Live Demo
            </a>
          )}
          {project.downloadLink && (
            <a
              href={project.downloadLink}
              target="_blank"
              rel="noopener noreferrer"
              className="ios-glass-btn flex-1 justify-center inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500/30 border-emerald-300/30 text-white text-sm font-medium"
            >
              <Download size={14} /> Download
            </a>
          )}
          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="ios-glass-btn flex-1 justify-center inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-gray-200 text-sm font-medium"
            >
              <Github size={14} /> View Code
            </a>
          )}
        </div>
      </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectCard;

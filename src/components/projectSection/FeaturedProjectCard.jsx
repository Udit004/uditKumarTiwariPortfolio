"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ExternalLink, Github, Zap } from "lucide-react";
import TechBadge from "./TechBadge";

const FeaturedProjectCard = ({ project }) => {
  const cardRef = useRef(null);
  const frameRef = useRef(null);
  const rafRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const previewY = useTransform(scrollYProgress, [0, 0.5, 1], [28, 0, -28]);
  const previewScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.97]);
  const textY = useTransform(scrollYProgress, [0, 0.5, 1], [14, 0, -14]);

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

      if (frameRef.current) {
        const nx = (x / rect.width - 0.5) * 2;
        const ny = (y / rect.height - 0.5) * 2;
        frameRef.current.style.transform = `perspective(1000px) rotateY(${nx * 4}deg) rotateX(${-ny * 3.5}deg) translateZ(8px)`;
      }
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (frameRef.current) {
      frameRef.current.style.transform =
        "perspective(1000px) rotateY(0deg) rotateX(0deg) translateZ(0px)";
    }
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -16, scale: 0.98 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="surface-card group relative rounded-3xl overflow-hidden mb-8 will-change-transform"
    >
      {/* Pointer-tracking radial spotlight (zero React re-renders) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(600px circle at var(--mx, 50%) var(--my, 50%), rgba(168, 85, 247, 0.14), rgba(56, 189, 248, 0.05) 40%, transparent 70%)",
        }}
      />

      <div className="relative z-10 grid lg:grid-cols-2 gap-0">
        <motion.div
          style={{ y: textY }}
          className="p-8 sm:p-10 flex flex-col justify-center will-change-transform"
        >
          <span className="inline-flex w-fit items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/15 text-purple-300 text-xs font-semibold mb-6 border border-purple-500/30 shadow-[0_0_20px_rgba(168,85,247,0.2)]">
            <Zap size={12} /> Featured
          </span>
          <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight">
            {project.title}
          </h3>
          <p className="text-gray-300 leading-relaxed mb-6">{project.description}</p>
          <div className="flex flex-wrap gap-2 mb-8">
            {project.technologies.slice(0, 6).map((tech) => (
              <TechBadge key={tech} tech={tech} />
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="ios-glass-btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-medium"
              >
                <ExternalLink size={16} /> Live Demo
              </a>
            )}
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="ios-glass-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-gray-100 font-medium"
              >
                <Github size={16} /> View Code
              </a>
            )}
          </div>
        </motion.div>

        <div className="relative bg-slate-950/60 p-4 sm:p-6 flex items-center">
          <motion.div
            style={{ y: previewY, scale: previewScale }}
            className="w-full will-change-transform"
          >
            <div
              ref={frameRef}
              className="w-full rounded-xl overflow-hidden border border-white/10 shadow-2xl transition-transform duration-300 ease-out will-change-transform"
            >
              <div className="flex items-center gap-1.5 bg-slate-900 px-3 py-2 border-b border-white/10">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
              </div>
              <div className="relative aspect-video bg-slate-800 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default FeaturedProjectCard;

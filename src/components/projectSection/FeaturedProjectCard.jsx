"use client";
import Image from "next/image";
import { ExternalLink, Github, Zap } from "lucide-react";
import TechBadge from "./TechBadge";

const FeaturedProjectCard = ({ project }) => (
  <div className="ios-glass-card relative rounded-3xl overflow-hidden mb-8">
    <div className="grid lg:grid-cols-2 gap-0">
      <div className="p-8 sm:p-10 flex flex-col justify-center">
        <span className="inline-flex w-fit items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/15 text-purple-300 text-xs font-semibold mb-6 border border-purple-500/30">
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
      </div>

      <div className="relative bg-slate-950/60 p-4 sm:p-6 flex items-center">
        <div className="w-full rounded-xl overflow-hidden border border-white/10 shadow-2xl">
          <div className="flex items-center gap-1.5 bg-slate-900 px-3 py-2 border-b border-white/10">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
          </div>
          <div className="relative aspect-video bg-slate-800">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default FeaturedProjectCard;
"use client";
import Image from "next/image";
import { ExternalLink, Github, Download } from "lucide-react";
import TechBadge from "./TechBadge";

const ProjectCard = ({ project }) => (
    <div className="ios-glass-card group rounded-2xl overflow-hidden hover:-translate-y-1">
        <div className="relative aspect-video overflow-hidden">
            <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
            />
        </div>
        <div className="p-6">
            <span className="inline-block px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 text-xs font-medium border border-purple-500/20 mb-3">
                {project.category}
            </span>
            <h3 className="text-lg font-bold text-white mb-2">{project.title}</h3>
            <p className="text-sm text-gray-400 leading-relaxed mb-4 line-clamp-3">{project.description}</p>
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
    </div >
  </div >
);

export default ProjectCard;
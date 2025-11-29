"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function ProjectCard({ project }: { project: any }) {
  return (
    <motion.article
      whileHover={{ y: -10 }}
      className="group h-full flex flex-col bg-dark-bg border border-neon-teal/30 rounded-xl overflow-hidden hover:shadow-[0_0_30px_rgba(0,242,234,0.4)] hover:border-neon-teal transition-all duration-300 relative"
    >
      {/* Glow Effect on Hover */}
      <div className="absolute inset-0 bg-neon-teal/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      {/* Project Image */}
      {project.images && project.images.length > 0 && (
        <div className="relative h-48 bg-dark-bg overflow-hidden border-b border-neon-teal/20">
          <Image
            src={project.images[0]}
            alt={project.title}
            fill
            className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
          />
          <div className="absolute inset-0 bg-neon-teal/20 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent" />

          {project.images.length > 1 && (
            <div className="absolute bottom-2 right-2 z-20 bg-black/70 backdrop-blur-sm px-2 py-1 rounded text-neon-teal text-xs font-mono border border-neon-teal/30">
              +{project.images.length - 1} more
            </div>
          )}
        </div>
      )}

      <div className="p-6 flex flex-col flex-grow relative z-10">
        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.slice(0, 3).map((t: string) => (
            <span key={t} className="text-[10px] font-mono uppercase tracking-wider text-neon-cyan bg-neon-cyan/10 px-2 py-1 rounded border border-neon-cyan/20">
              {t}
            </span>
          ))}
          {project.tech.length > 3 && (
            <span className="text-[10px] font-mono uppercase tracking-wider text-text-muted bg-white/5 px-2 py-1 rounded border border-white/10">
              +{project.tech.length - 3}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="font-sans text-2xl font-bold text-text-main mb-3 group-hover:text-neon-teal transition-colors">
          <Link href={`/projects/${project.slug}`}>
            {project.title}
          </Link>
        </h3>

        {/* Summary */}
        <p className="text-text-muted leading-relaxed text-sm flex-grow line-clamp-3 mb-6">
          {project.summary}
        </p>

        {/* View Details Link */}
        <div className="mt-auto pt-4 border-t border-neon-teal/10 flex justify-between items-center">
          <Link href={`/projects/${project.slug}`} className="text-sm font-bold uppercase tracking-widest text-neon-teal group-hover:text-neon-cyan transition-colors flex items-center gap-2">
            View Project <span className="text-lg transition-transform group-hover:translate-x-1">→</span>
          </Link>

          <div className="w-2 h-2 rounded-full bg-neon-teal shadow-[0_0_5px_#00F2EA]" />
        </div>
      </div>
    </motion.article>
  );
}

"use client";

import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import { motion } from "framer-motion";

export default function ProjectsGrid() {
  return (
    <section id="projects" className="bg-dark-bg py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 border-b border-neon-teal/20 pb-8"
        >
          <div>
            <span className="text-neon-teal font-mono text-sm tracking-widest uppercase mb-2 block">Selected Work</span>
            <h2 className="font-serif text-5xl md:text-6xl text-text-main">
              Featured <br />
              <span className="italic text-neon-cyan text-glow">Projects</span>
            </h2>
          </div>

          <div className="text-right">
            <div className="text-neon-teal font-mono text-4xl font-bold">
              {projects.length < 10 ? `0${projects.length}` : projects.length}
            </div>
            <div className="text-text-muted text-sm uppercase tracking-wider">
              Total Projects
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p, index) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

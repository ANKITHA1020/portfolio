"use client";

import { motion } from "framer-motion";
import {
  SiHtml5, SiCss3, SiJavascript, SiPython, SiC, SiCplusplus,
  SiDjango, SiGit, SiGithub, SiAmazon,
  SiMysql, SiPostgresql, SiSqlite
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { VscCode } from "react-icons/vsc";

export default function Skills() {
  const skills = {
    "Languages & Frameworks": [
      { name: 'HTML', icon: SiHtml5 },
      { name: 'CSS', icon: SiCss3 },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'Python', icon: SiPython },
      { name: 'Java', icon: FaJava },
      { name: 'C', icon: SiC },
      { name: 'C++', icon: SiCplusplus },
      { name: 'Django', icon: SiDjango },
      { name: 'J2EE', icon: FaJava },
    ],
    "Tools & Databases": [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'VS Code', icon: VscCode },
      { name: 'AWS', icon: SiAmazon },
      { name: 'MySQL', icon: SiMysql },
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'SQLite', icon: SiSqlite }
    ]
  };

  return (
    <section id="skills" className="bg-dark-bg py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-teal/20 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl text-text-main mb-4">
            Technical <span className="text-neon-teal text-glow">Expertise</span>
          </h2>
          <div className="w-24 h-1 bg-neon-teal mx-auto shadow-[0_0_10px_#00F2EA]" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {Object.entries(skills).map(([category, items], idx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, x: idx === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="glass-panel p-8 rounded-xl border border-neon-teal/20 hover:border-neon-teal/50 hover:shadow-[0_0_25px_rgba(0,242,234,0.3)] transition-all duration-300"
            >
              <h3 className="font-mono text-neon-cyan text-xl mb-8 flex items-center gap-3">
                <span className="text-2xl">✦</span> {category}
              </h3>

              <div className="grid grid-cols-3 sm:grid-cols-4 gap-6">
                {items.map((item, i) => (
                  <motion.div
                    key={item.name}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="flex flex-col items-center gap-3 group"
                  >
                    <div className="w-16 h-16 rounded-lg bg-dark-bg border border-neon-teal/20 flex items-center justify-center text-3xl text-text-muted group-hover:text-neon-teal group-hover:border-neon-teal group-hover:shadow-[0_0_15px_rgba(0,242,234,0.3)] transition-all duration-300">
                      <item.icon />
                    </div>
                    <span className="text-xs font-mono text-text-muted group-hover:text-neon-teal transition-colors">
                      {item.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

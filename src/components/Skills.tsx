"use client";

import { motion } from "framer-motion";
import {
  SiHtml5, SiCss3, SiJavascript, SiPython, SiC, SiCplusplus,
  SiDjango, SiGit, SiGithub, SiAmazon,
  SiMysql, SiPostgresql, SiSqlite,
  SiTableau
} from "react-icons/si";
import { FaJava, FaFileExcel, FaFileWord } from "react-icons/fa";
import { VscCode } from "react-icons/vsc";
import { BsBarChart } from "react-icons/bs";

export default function Skills() {
  const skills = {
    "Frontend Development": [
      { name: 'HTML5', icon: SiHtml5 },
      { name: 'CSS3', icon: SiCss3 },
      { name: 'JavaScript', icon: SiJavascript },
      // { name: 'React', icon: SiReact }, // Uncomment if applicable
    ],
    "Backend Development": [
      { name: 'Python', icon: SiPython },
      { name: 'Django', icon: SiDjango },
      { name: 'Java', icon: FaJava },
      { name: 'J2EE', icon: FaJava },
      { name: 'C++', icon: SiCplusplus },
    ],
    "Database & Cloud": [
      { name: 'MySQL', icon: SiMysql },
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'AWS', icon: SiAmazon },
      { name: 'SQLite', icon: SiSqlite },
    ],
    "Data Analysis": [
      { name: 'Power BI', icon: BsBarChart },
      { name: 'Tableau', icon: SiTableau },
      { name: 'Excel', icon: FaFileExcel },
      { name: 'Word', icon: FaFileWord },
    ],
    "Tools & Concepts": [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'VS Code', icon: VscCode },
      { name: 'Cursor IDE', icon: VscCode },
      { name: 'REST APIs', icon: VscCode },
      { name: 'OOP', icon: VscCode },
    ]
  };

  return (
    <section id="skills" className="bg-dark-bg py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl text-text-main mb-4">
            Technical <span className="text-primary text-glow">Expertise</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto shadow-[0_0_10px_rgba(56,189,248,0.5)]" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {Object.entries(skills).map(([category, items], idx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, x: idx === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="glass-panel p-8 rounded-xl border border-primary/20 hover:border-primary/50 hover:shadow-[0_0_25px_rgba(56,189,248,0.3)] transition-all duration-300"
            >
              <h3 className="font-mono text-secondary text-xl mb-8 flex items-center gap-3">
                <span className="text-2xl">✦</span> {category}
              </h3>

              <div className="grid grid-cols-3 sm:grid-cols-4 gap-6">
                {items.map((item, i) => (
                  <motion.div
                    key={item.name}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="flex flex-col items-center gap-3 group"
                  >
                    <div className="w-16 h-16 rounded-lg bg-dark-bg border border-primary/20 flex items-center justify-center text-3xl text-text-muted group-hover:text-primary group-hover:border-primary group-hover:shadow-[0_0_15px_rgba(56,189,248,0.3)] transition-all duration-300">
                      <item.icon />
                    </div>
                    <span className="text-xs font-mono text-text-muted group-hover:text-primary transition-colors">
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

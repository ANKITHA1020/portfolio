"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const titles = ["FULL-STACK DEVELOPER", "PYTHON SPECIALIST", "WEB ENGINEER"];
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitleIndex((prevIndex) => (prevIndex + 1) % titles.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [titles.length]);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-dark-bg flex flex-col justify-center items-center pt-20 md:pt-0">
      {/* Background Glow Effects */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-secondary/5 rounded-full blur-[120px]" />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-20 [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

      {/* Main Hero Content */}
      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-primary font-mono text-sm md:text-base tracking-[0.2em] mb-6 uppercase font-semibold">
            Hello, I am Ankitha
          </h2>

          <h1 className="font-sans font-bold text-4xl md:text-6xl lg:text-7xl text-text-main leading-tight mb-8 tracking-tight">
            Building <span className="animate-shimmer">Scalable</span> <br />
            Digital Solutions
          </h1>

          <div className="h-12 md:h-16 mb-8 overflow-hidden">
            <motion.div
              key={currentTitleIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-xl md:text-2xl font-mono text-text-muted"
            >
              {titles[currentTitleIndex]}
            </motion.div>
          </div>

          <p className="text-text-muted text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10 font-light">
            I craft robust web applications using Python, Django, and modern JavaScript.
            Focused on performance, security, and user experience.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#projects"
              className="px-8 py-4 bg-primary text-dark-bg font-bold uppercase tracking-widest hover:bg-accent hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] transition-all duration-300 min-w-[200px] rounded-sm"
            >
              View Work
            </a>
            <a
              href="#contact"
              className="px-8 py-4 border border-primary/30 text-primary font-bold uppercase tracking-widest hover:bg-primary/10 transition-all duration-300 min-w-[200px] rounded-sm"
            >
              Contact Me
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

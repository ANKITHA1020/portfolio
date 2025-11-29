"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Hero() {
  const titles = ["FULL-STACK\nDEVELOPER", "SOFTWARE\nENGINEER", "WEB\nDEVELOPER"];
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitleIndex((prevIndex) => (prevIndex + 1) % titles.length);
    }, 900); // Change every 3 seconds

    return () => clearInterval(interval);
  }, [titles.length]);

  return (
    <section className="relative w-full overflow-hidden bg-dark-bg">
      {/* Background Glow Effects */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-teal/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-cyan/10 rounded-full blur-[100px]" />
      </div>

      {/* Main Hero Content */}
      <div className="min-h-screen relative flex flex-col justify-center pt-20">
        <div className="container mx-auto px-4">

          {/* Centered Typography */}
          <div className="max-w-4xl mx-auto flex flex-col justify-center items-center text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="w-full"
            >
              <h2 className="text-neon-teal font-mono text-lg md:text-xl tracking-widest mb-4">
                HI, I AM ANKITHA
              </h2>
              <h1 className="font-sans font-bold text-5xl md:text-7xl lg:text-8xl text-text-main leading-tight mb-6">
                <motion.span
                  key={currentTitleIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="text-transparent bg-clip-text bg-gradient-to-r from-neon-teal to-neon-cyan text-glow inline-block"
                >
                  {titles[currentTitleIndex].split('\n').map((line, i) => (
                    <span key={i}>
                      {line}
                      {i === 0 && <br />}
                    </span>
                  ))}
                </motion.span>
              </h1>
              <p className="text-text-muted text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-8">
                Building robust and scalable web applications with modern technologies.
                Specializing in Django, Python, and JavaScript to create elegant digital solutions.
              </p>

              <div className="flex flex-wrap gap-4 justify-center">
                <a
                  href="#projects"
                  className="px-8 py-3 bg-neon-teal text-dark-bg font-bold rounded-none hover:bg-neon-cyan transition-all duration-300 shadow-[0_0_20px_rgba(0,242,234,0.4)] hover:shadow-[0_0_30px_rgba(0,242,234,0.6)]"
                >
                  VIEW PROJECTS
                </a>
                <a
                  href="#contact"
                  className="px-8 py-3 border border-neon-teal text-neon-teal font-bold rounded-none hover:bg-neon-teal/10 transition-all duration-300"
                >
                  CONTACT ME
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-neon-teal/60 text-xs tracking-[0.3em] uppercase animate-pulse">Scroll Down</span>
          <div className="w-px h-16 bg-gradient-to-b from-neon-teal to-transparent" />
        </motion.div>
      </div>

      {/* About Section Integrated */}
      <div id="about" className="relative py-24 bg-dark-bg">
        <div className="container mx-auto px-4">
          <div className="glass-panel p-8 md:p-12 rounded-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-20">
              <span className="text-9xl font-bold text-transparent text-outline select-none">ABOUT</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
              <div>
                <h3 className="text-neon-teal font-mono text-sm tracking-widest mb-2">WHO I AM</h3>
                <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-6">
                  Passionate about creating <span className="text-neon-cyan">digital experiences</span>
                </h2>
                <p className="text-text-muted leading-relaxed mb-6">
                  I am a Full-Stack / Web Developer with experience building scalable applications using Python, Django, JavaScript, HTML/CSS, J2EE, and MySQL. I enjoy solving problems, writing clean code, and creating real-world solutions with intuitive UI and efficient back-end logic.
                </p>
                <p className="text-text-muted leading-relaxed mb-6">
                  I have built AI-powered platforms, management systems, and secure access-control applications—strengthening my skills in authentication, REST APIs, CRUD operations, database design, and cloud deployment. I am also an AWS Cloud Practitioner.
                </p>
                <p className="text-text-muted leading-relaxed mb-6">
                  I’m actively looking for roles as a Web Developer, Full-Stack Developer, or Software Developer where I can contribute to impactful projects while growing professionally.
                </p>
                <div className="flex gap-4 text-neon-teal">
                  <a href="https://github.com/ANKITHA1020/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 border border-neon-teal/20 rounded bg-dark-bg/50 group hover:border-neon-teal/50 hover:shadow-[0_0_15px_rgba(0,242,234,0.2)] transition-all duration-300">
                  <h4 className="text-neon-teal font-bold mb-1">Problem Solving</h4>
                  <p className="text-xs text-text-muted">Analytical approach to complex challenges</p>
                </div>
                <div className="p-4 border border-neon-teal/20 rounded bg-dark-bg/50 group hover:border-neon-teal/50 hover:shadow-[0_0_15px_rgba(0,242,234,0.2)] transition-all duration-300">
                  <h4 className="text-neon-teal font-bold mb-1">Team Collaboration</h4>
                  <p className="text-xs text-text-muted">Effective communication & teamwork</p>
                </div>
                <div className="p-4 border border-neon-teal/20 rounded bg-dark-bg/50 group hover:border-neon-teal/50 hover:shadow-[0_0_15px_rgba(0,242,234,0.2)] transition-all duration-300">
                  <h4 className="text-neon-teal font-bold mb-1">Adaptability</h4>
                  <p className="text-xs text-text-muted">Quick learner of new technologies</p>
                </div>
                <div className="p-4 border border-neon-teal/20 rounded bg-dark-bg/50 group hover:border-neon-teal/50 hover:shadow-[0_0_15px_rgba(0,242,234,0.2)] transition-all duration-300">
                  <h4 className="text-neon-teal font-bold mb-1">Time Management</h4>
                  <p className="text-xs text-text-muted">Efficient project delivery & planning</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Download, Mail } from "lucide-react";

export default function About() {
    return (
        <section id="about" className="relative py-24 bg-dark-bg overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-neon-teal/5 to-transparent pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                        {/* Left Column: Text Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-neon-teal font-mono text-sm tracking-widest mb-4 flex items-center gap-2">
                                <span className="w-8 h-px bg-neon-teal"></span>
                                ABOUT ME
                            </h2>
                            <h3 className="text-3xl md:text-4xl font-bold text-text-main mb-6 leading-tight">
                                Driven by <span className="text-neon-cyan">Innovation</span>, <br />
                                Grounded in <span className="text-neon-pink">Engineering</span>.
                            </h3>

                            <div className="space-y-6 text-text-muted text-lg leading-relaxed">
                                <p>
                                    I am a <strong className="text-text-main">Full-Stack Developer</strong> with a strong foundation in building scalable web applications. My expertise lies in bridging the gap between complex backend logic and intuitive frontend design.
                                </p>
                                <p>
                                    With a Master's in Computer Applications (Pursuing) and hands-on experience in <strong className="text-text-main">Django, Python, and JavaScript</strong>, I focus on creating software that solves real-world problems. I have successfully delivered projects ranging from AI-powered tools to secure enterprise management systems.
                                </p>
                                <p>
                                    I am currently seeking opportunities to leverage my technical skills in a challenging environment where I can contribute to impactful projects and continue my growth as a software engineer.
                                </p>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-wrap gap-4 mt-10">
                                <a
                                    href="/resume.pdf"
                                    target="_blank"
                                    className="flex items-center gap-2 px-6 py-3 bg-neon-teal text-dark-bg font-bold hover:bg-neon-cyan hover:shadow-[0_0_20px_rgba(0,242,234,0.4)] transition-all duration-300"
                                >
                                    <Download className="w-4 h-4" />
                                    Download Resume
                                </a>
                                <a
                                    href="#contact"
                                    className="flex items-center gap-2 px-6 py-3 border border-neon-teal/30 text-neon-teal font-bold hover:bg-neon-teal/10 transition-all duration-300"
                                >
                                    <Mail className="w-4 h-4" />
                                    Contact Me
                                </a>
                            </div>
                        </motion.div>

                        {/* Right Column: Stats / Visuals */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="relative"
                        >
                            <div className="grid grid-cols-2 gap-6">
                                <div className="p-6 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm hover:border-neon-teal/50 transition-colors group">
                                    <h4 className="text-4xl font-bold text-neon-teal mb-2 group-hover:scale-110 transition-transform origin-left">4+</h4>
                                    <p className="text-sm font-mono text-text-muted uppercase tracking-wider">Major Projects<br />Completed</p>
                                </div>
                                <div className="p-6 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm hover:border-neon-pink/50 transition-colors group mt-8">
                                    <h4 className="text-4xl font-bold text-neon-pink mb-2 group-hover:scale-110 transition-transform origin-left">01</h4>
                                    <p className="text-sm font-mono text-text-muted uppercase tracking-wider">Years of<br />Coding Experience</p>
                                </div>
                                <div className="p-6 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm hover:border-neon-cyan/50 transition-colors group">
                                    <h4 className="text-4xl font-bold text-neon-cyan mb-2 group-hover:scale-110 transition-transform origin-left">8+</h4>
                                    <p className="text-sm font-mono text-text-muted uppercase tracking-wider">Certifications<br />Earned</p>
                                </div>
                                <div className="p-6 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm hover:border-neon-teal/50 transition-colors group mt-8">
                                    <h4 className="text-4xl font-bold text-text-main mb-2 group-hover:scale-110 transition-transform origin-left">100%</h4>
                                    <p className="text-sm font-mono text-text-muted uppercase tracking-wider">Commitment to<br />Excellence</p>
                                </div>
                            </div>

                            {/* Decorative Circle */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-neon-teal/10 rounded-full -z-10 animate-spin-slow" />
                        </motion.div>

                    </div>
                </div>
            </div>
        </section>
    );
}

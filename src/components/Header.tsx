"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Header() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-glass-black backdrop-blur-md border-b border-neon-teal/20 py-4" : "bg-transparent py-6"
                }`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <div className="font-serif font-bold text-2xl text-neon-teal flex items-center gap-2 text-glow">
                    <span className="text-white text-3xl">✦</span> Ankitha K N
                </div>
                <nav className="hidden md:flex space-x-8 text-sm font-medium text-text-main items-center">
                    {['About', 'Certifications', 'Projects', 'Contact'].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="relative group hover:text-neon-teal transition-colors uppercase tracking-wider"
                        >
                            {item}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon-teal transition-all group-hover:w-full shadow-[0_0_8px_#00F2EA]" />
                        </a>
                    ))}

                    <div className="relative group">
                        <button className="hover:text-neon-teal transition-colors uppercase tracking-wider flex items-center gap-2">
                            Resume
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>
                        <div className="absolute top-full right-0 mt-2 w-48 bg-dark-bg border border-neon-teal/30 shadow-neon rounded-md overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="block px-4 py-3 hover:bg-neon-teal/10 text-text-main hover:text-neon-teal transition-colors flex items-center gap-2">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                                View Resume
                            </a>
                            <a href="/resume.pdf" download="Ankitha_KN_Resume.pdf" className="block px-4 py-3 hover:bg-neon-teal/10 text-text-main hover:text-neon-teal transition-colors flex items-center gap-2 border-t border-neon-teal/10">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                Download Resume
                            </a>
                        </div>
                    </div>

                    <a href="#contact" className="px-6 py-2 border border-neon-teal text-neon-teal rounded-full hover:bg-neon-teal hover:text-dark-bg transition-all duration-300 uppercase tracking-wider font-bold shadow-[0_0_10px_rgba(0,242,234,0.2)] hover:shadow-[0_0_20px_rgba(0,242,234,0.6)]">
                        Get in touch
                    </a>
                </nav>
            </div>
        </motion.header>
    );
}

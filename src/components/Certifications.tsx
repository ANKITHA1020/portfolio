"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Award, CheckCircle2, X, ExternalLink } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

interface Certification {
    name: string;
    issuer: string;
    icon?: string;
    image?: string;
}

export default function Certifications() {
    const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

    const certifications: Certification[] = [
        {
            name: "AWS Cloud Practitioner Certificate (CLF-C02)",
            issuer: "TATA STRIVE",
            icon: "☁️",
            image: "/certificates/aws-cp-certificate.png"
        },
        {
            name: "Dell Women & AI Program",
            issuer: "DELL TECHNOLOGY",
            icon: "🤖",
            image: "/certificates/dell-ai-certificate.png"
        },
        {
            name: "Power BI for Beginners",
            issuer: "Simplilearn SkillUP",
            icon: "📊",
            image: "/certificates/powerbi-certificate.png"
        },
        {
            name: "Introduction to Artificial Intelligence",
            issuer: "Simplilearn SkillUP",
            icon: "🧠",
            image: "/certificates/intro-ai-certificate.png"
        },
        {
            name: "Introduction to Cloud Computing",
            issuer: "Simplilearn SkillUP",
            icon: "☁️",
            image: "/certificates/intro-cloud-certificate.png"
        },
        {
            name: "Java Programming",
            issuer: "MCUBE",
            icon: "☕"
        },
        {
            name: "IoT Applications Workshop",
            issuer: "Workshop Certification",
            icon: "🔌"
        },
        {
            name: "Julia Programming Workshop",
            issuer: "Workshop Certification",
            icon: "📉"
        }
    ];

    return (
        <section id="certifications" className="bg-dark-bg py-24 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-neon-pink/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-0 w-[350px] h-[350px] bg-neon-teal/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="font-serif text-4xl md:text-5xl text-text-main mb-4">
                        Certifications & <span className="text-neon-pink text-glow">Achievements</span>
                    </h2>
                    <div className="w-24 h-1 bg-neon-pink mx-auto shadow-[0_0_10px_#FF006E]" />
                    <p className="mt-6 text-text-muted font-mono text-sm max-w-2xl mx-auto">
                        Professional certifications and specialized training programs
                    </p>
                </motion.div>

                <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.02, y: -5 }}
                            onClick={() => cert.image && setSelectedCert(cert)}
                            className={`glass-panel p-6 rounded-xl border border-neon-pink/20 hover:border-neon-pink/50 hover:shadow-[0_0_25px_rgba(255,0,110,0.3)] transition-all duration-300 group relative overflow-hidden ${cert.image ? 'cursor-pointer' : ''}`}
                        >
                            {/* Hover Gradient Effect */}
                            <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/5 to-neon-teal/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                            {/* Left Accent Bar */}
                            <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-neon-pink to-neon-teal opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                            <div className="relative z-10 flex items-start gap-4">
                                {/* Icon */}
                                <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-dark-bg border border-neon-pink/30 flex items-center justify-center text-2xl group-hover:border-neon-pink group-hover:shadow-[0_0_15px_rgba(255,0,110,0.3)] transition-all duration-300">
                                    {cert.icon || <Award className="w-6 h-6 text-neon-pink" />}
                                </div>

                                {/* Content */}
                                <div className="flex-grow">
                                    <h3 className="font-sans text-lg font-bold text-text-main mb-2 group-hover:text-neon-pink transition-colors">
                                        {cert.name}
                                    </h3>
                                    <div className="flex items-center gap-2 text-text-muted font-mono text-sm">
                                        <CheckCircle2 className="w-4 h-4 text-neon-teal" />
                                        <span className="uppercase tracking-wider">{cert.issuer}</span>
                                    </div>
                                    {cert.image && (
                                        <div className="mt-3 text-xs font-mono text-neon-pink flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <ExternalLink className="w-3 h-3" />
                                            View Certificate
                                        </div>
                                    )}
                                </div>

                                {/* Badge */}
                                <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <div className="w-8 h-8 rounded-full bg-neon-pink/10 border border-neon-pink/30 flex items-center justify-center">
                                        <Award className="w-4 h-4 text-neon-pink" />
                                    </div>
                                </div>
                            </div>

                            {/* Bottom Glow Line */}
                            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-pink/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </motion.div>
                    ))}
                </div>

                {/* Stats Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="mt-16 text-center"
                >
                    <div className="inline-flex items-center gap-3 glass-panel px-8 py-4 rounded-full border border-neon-pink/20">
                        <Award className="w-5 h-5 text-neon-pink" />
                        <span className="font-mono text-text-main">
                            <span className="text-2xl font-bold text-neon-pink">{certifications.length}</span>
                            <span className="text-text-muted ml-2">Professional Certifications</span>
                        </span>
                    </div>
                </motion.div>
            </div>

            {/* Certificate Modal */}
            <AnimatePresence>
                {selectedCert && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedCert(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative max-w-4xl w-full bg-dark-bg rounded-xl border border-neon-pink/30 shadow-neon overflow-hidden"
                        >


                            <div className="p-1">
                                <div className="relative aspect-[4/3] w-full">
                                    {selectedCert.image && (
                                        <Image
                                            src={selectedCert.image}
                                            alt={selectedCert.name}
                                            fill
                                            className="object-contain"
                                        />
                                    )}
                                </div>
                            </div>

                            <div className="p-6 border-t border-neon-pink/20 bg-glass-black flex flex-col sm:flex-row justify-between items-center gap-4">
                                <div>
                                    <h3 className="text-xl font-bold text-text-main">{selectedCert.name}</h3>
                                    <p className="text-neon-pink font-mono text-sm mt-1">{selectedCert.issuer}</p>
                                </div>
                                <button
                                    onClick={() => setSelectedCert(null)}
                                    className="px-6 py-2 bg-neon-pink/10 hover:bg-neon-pink/20 border border-neon-pink/50 text-neon-pink rounded-full transition-all duration-300 font-mono text-sm uppercase tracking-wider hover:shadow-[0_0_15px_rgba(255,0,110,0.3)]"
                                >
                                    Close Preview
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}

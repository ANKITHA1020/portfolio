"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";

export default function Experience() {
    const experiences = [
        {
            role: "Dell Women in AI Participant",
            company: "Dell Technologies",
            period: "2024",
            location: "Bangalore University",
            description: "Selected for the prestigious Women in AI program. Gained hands-on experience in Power BI concepts, ETL workflows, and industry best practices.",
            skills: ["Power BI", "Microsoft Excel", "ETL"]
        },
        {
            role: "AWS Cloud Practitioner ",
            company: "Tata Strive",
            period: "2024",
            location: "Bangalore University",
            description: "Completed intensive training on AWS Cloud fundamentals, security, and architecture. Acquired practical knowledge of cloud deployment and management.",
            skills: ["AWS", "Cloud Computing", "Security"]
        }
    ];

    return (
        <section id="experience" className="py-24 bg-dark-bg relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="font-serif text-4xl md:text-5xl text-text-main mb-4">
                        Experience & <span className="text-primary text-glow">Training</span>
                    </h2>
                    <div className="w-24 h-1 bg-primary mx-auto shadow-[0_0_10px_rgba(56,189,248,0.5)]" />
                </motion.div>

                <div className="max-w-4xl mx-auto">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="relative pl-8 md:pl-0 py-8 group"
                        >
                            {/* Timeline Line */}
                            <div className="hidden md:block absolute left-[180px] top-0 bottom-0 w-px bg-primary/20 group-last:bottom-auto group-last:h-full" />

                            {/* Timeline Dot */}
                            <div className="hidden md:flex absolute left-[180px] top-10 w-12 h-12 bg-dark-bg border border-primary rounded-full -translate-x-6 items-center justify-center z-10 shadow-[0_0_10px_rgba(56,189,248,0.3)] group-hover:shadow-[0_0_20px_rgba(56,189,248,0.6)] transition-all duration-300">
                                <Briefcase className="w-5 h-5 text-primary" />
                            </div>

                            <div className="md:flex gap-12 items-start">
                                {/* Year / Period */}
                                <div className="md:w-[180px] md:text-right shrink-0 pt-3 pr-8">
                                    <span className="font-mono text-secondary text-lg font-bold">{exp.period}</span>
                                    <div className="text-xs text-text-muted mt-1 flex items-center justify-end gap-1">
                                        <MapPin className="w-3 h-3" /> {exp.location}
                                    </div>
                                </div>

                                {/* Content Card */}
                                <div className="flex-grow pl-4 md:pl-0">
                                    <div className="glass-panel p-6 rounded-xl border border-primary/10 hover:border-primary/30 hover:shadow-[0_0_20px_rgba(56,189,248,0.25)] transition-all duration-300 relative overflow-hidden group-hover:shadow-lg">
                                        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                        <h3 className="font-sans text-2xl font-bold text-text-main mb-2 group-hover:text-primary transition-colors">
                                            {exp.role}
                                        </h3>
                                        <h4 className="font-mono text-text-muted text-sm mb-4 uppercase tracking-widest flex items-center gap-2">
                                            <span className="w-2 h-2 bg-secondary rounded-full" />
                                            {exp.company}
                                        </h4>

                                        <p className="text-text-main/80 leading-relaxed font-sans text-lg border-l-2 border-primary/20 pl-4 mb-6">
                                            {exp.description}
                                        </p>

                                        <div className="flex flex-wrap gap-2">
                                            {exp.skills.map((skill) => (
                                                <span key={skill} className="px-3 py-1 bg-primary/5 text-primary text-xs font-mono uppercase tracking-wider rounded border border-primary/10">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

"use client";

import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { projects } from '@/data/projects';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';

export default function ProjectPage({ params }: { params: { slug: string } }) {
    const project = projects.find(p => p.slug === params.slug);

    if (!project) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-dark-bg text-text-main pt-24 pb-16">
            {/* Background Glow */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-neon-teal/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-neon-pink/5 rounded-full blur-[120px]" />
            </div>

            <div className="container mx-auto px-4 max-w-5xl relative z-10">
                {/* Back Button */}
                <Link
                    href="/#projects"
                    className="inline-flex items-center gap-2 text-text-muted hover:text-neon-teal transition-colors mb-8 font-mono text-sm group"
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    Back to portfolio
                </Link>

                {/* Project Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-12 border-b border-neon-teal/20 pb-12"
                >
                    <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-6">
                        <h1 className="font-sans text-4xl md:text-6xl font-bold text-text-main leading-tight">
                            {project.title}
                        </h1>
                        <div className="flex gap-3">
                            {/* Placeholder for live/github links if they existed in data */}
                            {/* <a href="#" className="p-2 border border-neon-teal/30 rounded-full hover:bg-neon-teal/10 text-neon-teal transition-colors"><Github className="w-5 h-5" /></a> */}
                        </div>
                    </div>

                    <p className="text-xl text-text-muted max-w-3xl leading-relaxed">
                        {project.summary}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-3 mt-8">
                        {project.tech.map((tech) => (
                            <span
                                key={tech}
                                className="px-4 py-2 bg-neon-teal/5 border border-neon-teal/20 text-neon-teal font-mono text-sm rounded hover:bg-neon-teal/10 transition-colors cursor-default"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-12">
                        {/* Overview */}
                        <motion.section
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            <h2 className="text-2xl font-bold text-text-main mb-4 flex items-center gap-2">
                                <span className="w-2 h-8 bg-neon-teal rounded-full" />
                                Project Overview
                            </h2>
                            <p className="text-text-muted leading-relaxed text-lg">
                                {project.description}
                            </p>
                        </motion.section>

                        {/* Problem & Solution Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="p-6 rounded-xl bg-white/5 border border-white/10"
                            >
                                <h3 className="text-neon-pink font-mono mb-3 flex items-center gap-2">
                                    <span className="text-xl">!</span> THE PROBLEM
                                </h3>
                                <p className="text-text-muted text-sm leading-relaxed">
                                    {/* @ts-ignore - problem exists in data now */}
                                    {project.problem}
                                </p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="p-6 rounded-xl bg-neon-teal/5 border border-neon-teal/20"
                            >
                                <h3 className="text-neon-teal font-mono mb-3 flex items-center gap-2">
                                    <span className="text-xl">✓</span> THE SOLUTION
                                </h3>
                                <p className="text-text-muted text-sm leading-relaxed">
                                    {/* @ts-ignore - solution exists in data now */}
                                    {project.solution}
                                </p>
                            </motion.div>
                        </div>

                        {/* Impact */}
                        <motion.section
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="p-8 rounded-xl bg-gradient-to-r from-neon-teal/10 to-transparent border-l-4 border-neon-teal"
                        >
                            <h3 className="text-xl font-bold text-text-main mb-2">Key Impact</h3>
                            <p className="text-text-muted italic">
                                "{/* @ts-ignore - impact exists in data now */}{project.impact}"
                            </p>
                        </motion.section>

                        {/* Key Features */}
                        {project.features && project.features.length > 0 && (
                            <motion.section
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                            >
                                <h2 className="text-2xl font-bold text-text-main mb-6">Key Features</h2>
                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {project.features.map((feature, idx) => (
                                        <motion.li
                                            key={idx}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.6 + idx * 0.1 }}
                                            className="flex items-start gap-3 text-text-muted"
                                        >
                                            <span className="text-neon-teal mt-1">▹</span>
                                            <span>{feature}</span>
                                        </motion.li>
                                    ))}
                                </ul>
                            </motion.section>
                        )}
                    </div>

                    {/* Sidebar / Screenshots */}
                    <div className="lg:col-span-1 space-y-8">
                        {project.images && project.images.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 }}
                                className="space-y-4"
                            >
                                <h3 className="font-mono text-sm text-text-muted uppercase tracking-widest mb-4">Gallery</h3>
                                {project.images.map((image, idx) => (
                                    <div
                                        key={idx}
                                        className="relative aspect-video rounded-lg overflow-hidden border border-white/10 group hover:border-neon-teal/50 transition-colors"
                                    >
                                        <Image
                                            src={image}
                                            alt={`${project.title} screenshot ${idx + 1}`}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    </div>
                                ))}
                            </motion.div>
                        )}
                    </div>
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="text-center mt-24 pt-12 border-t border-white/5"
                >
                    <h3 className="text-2xl font-bold text-text-main mb-6">Interested in this project?</h3>
                    <Link
                        href="/#contact"
                        className="inline-block px-8 py-4 bg-neon-teal text-dark-bg font-bold uppercase tracking-widest hover:bg-neon-cyan hover:shadow-[0_0_20px_rgba(0,242,234,0.4)] transition-all duration-300"
                    >
                        Contact Me
                    </Link>
                </motion.div>
            </div>
        </div>
    );
}

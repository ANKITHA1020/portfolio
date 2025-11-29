"use client";

import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { projects } from '@/data/projects';

export default function ProjectPage({ params }: { params: { slug: string } }) {
    const project = projects.find(p => p.slug === params.slug);

    if (!project) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-retro-cream pt-24 pb-16">
            <div className="container mx-auto px-4 max-w-5xl">
                {/* Back Button */}
                <Link
                    href="/#projects"
                    className="inline-flex items-center gap-2 text-retro-dark hover:text-retro-green transition-colors mb-8 font-mono text-sm"
                >
                    <span>←</span> Back to portfolio
                </Link>

                {/* Project Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-12"
                >
                    <h1 className="font-serif text-5xl md:text-6xl font-bold text-retro-dark mb-4">
                        {project.title}
                    </h1>
                    <p className="text-retro-green text-lg md:text-xl mb-6 italic">
                        {project.summary}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                            <span
                                key={tech}
                                className="px-4 py-2 bg-retro-green text-retro-cream font-mono text-sm uppercase tracking-wider rounded-full"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </motion.div>

                {/* Project Description */}
                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mb-12"
                >
                    <h2 className="font-serif text-3xl font-bold text-retro-dark mb-4 flex items-center gap-3">
                        <span className="text-retro-yellow text-4xl">✦</span>
                        About the Project
                    </h2>
                    <p className="text-retro-dark/80 text-lg leading-relaxed">
                        {project.description}
                    </p>
                </motion.section>

                {/* Key Features */}
                {project.features && project.features.length > 0 && (
                    <motion.section
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mb-12"
                    >
                        <h2 className="font-serif text-3xl font-bold text-retro-dark mb-6 flex items-center gap-3">
                            <span className="text-retro-yellow text-4xl">✦</span>
                            Key Features
                        </h2>
                        <ul className="space-y-3">
                            {project.features.map((feature, idx) => (
                                <motion.li
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 + idx * 0.1 }}
                                    className="flex items-start gap-4 text-retro-dark/80 text-lg"
                                >
                                    <span className="text-retro-green text-2xl mt-1">•</span>
                                    <span>{feature}</span>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.section>
                )}

                {/* Project Screenshots */}
                {project.images && project.images.length > 0 && (
                    <motion.section
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="mb-12"
                    >
                        <h2 className="font-serif text-3xl font-bold text-retro-dark mb-6 flex items-center gap-3">
                            <span className="text-retro-yellow text-4xl">✦</span>
                            Project Screenshots
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {project.images.map((image, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.5 + idx * 0.1 }}
                                    className="relative aspect-video bg-retro-green/10 rounded-lg overflow-hidden border-2 border-retro-green/20 hover:border-retro-yellow transition-colors group"
                                >
                                    <Image
                                        src={image}
                                        alt={`${project.title} screenshot ${idx + 1}`}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-retro-dark/80 to-transparent p-4">
                                        <p className="text-retro-cream text-sm font-mono">
                                            Screenshot {idx + 1} of {project.images.length}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.section>
                )}

                {/* Back to Projects Button */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="text-center mt-16"
                >
                    <Link
                        href="/#projects"
                        className="inline-block px-8 py-4 bg-retro-yellow text-retro-dark font-bold uppercase tracking-widest rounded-full hover:bg-retro-green hover:text-retro-cream transition-colors"
                    >
                        View More Projects
                    </Link>
                </motion.div>
            </div>
        </div>
    );
}

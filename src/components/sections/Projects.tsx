'use client';

import { motion } from 'framer-motion';
import { Github, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';

export function ProjectsSection() {
    const projects = [
        {
            title: 'FeastFlow',
            description:
                'A real-time canteen pre-ordering platform with slot booking, live order tracking, admin dashboard, and student authentication.',
            image: '/projects/feastflow.png',
            tech: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
            github: 'https://github.com/Vedikahh',
            demo: 'https://omm-codes.github.io/Quickbites/',
        },
        {
            title: 'AcadSync AI',
            description:
                'AI-powered academic scheduler that generates smart timetables, detects conflicts, and manages events for students and faculty.',
            image: '/projects/acadsync.png',
            tech: ['React', 'OpenAI API', 'MongoDB', 'Express'],
            github: 'https://github.com/Vedikahh',
            demo: 'https://acad-sync-psi.vercel.app/',
        },
        {
            title: 'VistaVault',
            description:
                'Modern image discovery platform using the Pexels API with infinite scroll, search, lazy loading, and responsive galleries.',
            image: '/projects/vistavault.png',
            tech: ['Next.js', 'Tailwind CSS', 'Pexels API'],
            github: 'https://github.com/Vedikahh',
            demo: 'https://vista-vault-three.vercel.app/',
        },
    ];

    return (
        <section
            id="projects"
            className="py-20 md:py-24 lg:py-28"
        >
            <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 xl:px-16">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-16 max-w-2xl"
                >
                    <span className="inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.25em] text-blue-400">
                        Featured Work
                    </span>

                    <h2 className="mt-6 text-4xl font-bold text-white sm:text-5xl">
                        Projects I&apos;m proud of.
                    </h2>

                    <p className="mt-5 text-lg leading-8 text-slate-400">
                        A selection of products I&apos;ve designed and built—from full-stack web
                        applications to AI-powered tools.
                    </p>
                </motion.div>

                {/* Project Cards */}
                <div className="space-y-10">
                    {projects.map((project, index) => (
                        <motion.article
                            key={project.title}
                            initial={{ opacity: 0, y: 35 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15 }}
                            whileHover={{ y: -4 }}
                            className="overflow-hidden rounded-3xl border border-slate-800 bg-[#08101F]/70 backdrop-blur-sm transition-all duration-300 hover:border-blue-500/40 hover:shadow-[0_0_45px_rgba(59,130,246,0.08)]"
                        >
                            <div className="grid gap-8 p-6 lg:grid-cols-[1.15fr_0.85fr] lg:p-8">
                                {/* Screenshot */}
                                <div className="group relative overflow-hidden rounded-2xl border border-slate-800">
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        width={1600}
                                        height={900}
                                        className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-[#020617]/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                </div>

                                {/* Content */}
                                <div className="flex flex-col justify-between">
                                    <div>
                                        <h3 className="text-3xl font-bold text-white">
                                            {project.title}
                                        </h3>

                                        <p className="mt-4 text-base leading-7 text-slate-400">
                                            {project.description}
                                        </p>

                                        <div className="mt-6 flex flex-wrap gap-2">
                                            {project.tech.map((tech) => (
                                                <span
                                                    key={tech}
                                                    className="rounded-full border border-slate-700 bg-slate-800/70 px-3 py-1 text-sm text-slate-300"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Buttons */}
                                    <div className="mt-8 flex gap-4">
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-700 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-blue-500 hover:text-blue-400"
                                        >
                                            <Github size={18} />
                                            Code
                                        </a>

                                        <a
                                            href={project.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-500"
                                        >
                                            Live Demo
                                            <ArrowUpRight size={18} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}

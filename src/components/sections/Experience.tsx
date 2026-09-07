'use client';

import { motion } from 'framer-motion';
import { BriefcaseBusiness, CalendarDays } from 'lucide-react';

export function ExperienceSection() {
    const experiences = [
        {
            role: 'Data Science & Analytics Intern',
            company: 'Imarticus Learning',
            period: 'Jan-Feb 2026 • ',
            location: 'Mumbai, India',
            bullets: [
                'Built interactive Power BI dashboards to visualize business and operational metrics.',
                'Wrote optimized SQL queries for large datasets and improved query performance.',
                'Used Python, Pandas, and NumPy for data cleaning, preprocessing, and automation workflows.',
            ],
        },
        {
            role: 'Backend Engineering Intern',
            company: 'MUQuestionPapers.com',
            period: 'Jun-April 2025 • ',
            location: 'Remote',
            bullets: [
                'Developed REST APIs using Node.js and Express.js for scalable backend services.',
                'Implemented JWT authentication and Role-Based Access Control (RBAC).',
                'Optimized MongoDB collections with indexing and efficient aggregation queries.',
            ],
        },
    ];

    return (
        <section
            id="experience"
            className="py-20 md:py-24 lg:py-28"
        >
            <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 xl:px-16">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-16 max-w-3xl"
                >
                    <span className="inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.25em] text-blue-400">
                        Experience
                    </span>

                    <h2 className="mt-6 text-4xl font-bold text-white sm:text-5xl">
                        Building real-world products.
                    </h2>

                    <p className="mt-5 text-lg leading-8 text-slate-400">
                        Hands-on experience developing backend systems, dashboards, APIs, and
                        data-driven applications through internships.
                    </p>
                </motion.div>

                {/* Timeline */}
                <div className="relative ml-3 border-l border-slate-700">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={exp.company}
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15 }}
                            className="relative mb-12 pl-10 last:mb-0"
                        >
                            {/* Timeline Dot */}
                            <div className="absolute -left-[9px] top-6 h-4 w-4 rounded-full border-4 border-[#020617] bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.6)]" />

                            {/* Card */}
                            <div className="rounded-3xl border border-slate-800 bg-[#08101F]/70 p-7 backdrop-blur-sm transition-all duration-300 hover:border-blue-500/40 hover:shadow-[0_0_35px_rgba(59,130,246,0.08)]">
                                {/* Company + Duration */}
                                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                                    <div>
                                        <div className="flex items-center gap-2 text-blue-400">
                                            <BriefcaseBusiness size={18} />
                                            <span className="text-sm font-medium">{exp.company}</span>
                                        </div>

                                        <h3 className="mt-2 text-2xl font-semibold text-white">
                                            {exp.role}
                                        </h3>

                                        <p className="mt-1 text-sm text-slate-500">{exp.location}</p>
                                    </div>

                                    <div className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/60 px-4 py-2 text-sm text-slate-300">
                                        <CalendarDays size={15} />
                                        {exp.period}
                                    </div>
                                </div>

                                {/* Bullet Points */}
                                <ul className="mt-6 space-y-4">
                                    {exp.bullets.map((item) => (
                                        <li
                                            key={item}
                                            className="flex items-start gap-3 text-slate-300"
                                        >
                                            <span className="mt-2 h-2 w-2 rounded-full bg-blue-400" />

                                            <span className="leading-7">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Mini Stats */}
                <div className="mt-20 grid gap-5 sm:grid-cols-3">
                    {[
                        { value: '2', label: 'Internships' },
                        { value: 'REST APIs', label: 'Built & Optimized' },
                        { value: 'Power BI + SQL', label: 'Analytics Stack' },
                    ].map((item) => (
                        <div
                            key={item.label}
                            className="rounded-2xl border border-slate-800 bg-[#08101F]/50 p-6"
                        >
                            <h4 className="text-2xl font-bold text-blue-400">{item.value}</h4>
                            <p className="mt-2 text-sm text-slate-500">{item.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
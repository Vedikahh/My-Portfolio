'use client';

import React from 'react';
import {
    BrainCircuit,
    Monitor,
    Server,
    Wrench,
    Sparkles,
} from 'lucide-react';

export function SkillsSection() {
    const skillGroups = [
        {
            category: 'Frontend',
            icon: Monitor,
            color: 'text-sky-400',
            description: 'Building responsive and modern user interfaces.',
            skills: [
                'React',
                'Next.js',
                'TypeScript',
                'JavaScript',
                'Tailwind CSS',
                'Redux',
            ],
        },
        {
            category: 'Backend',
            icon: Server,
            color: 'text-emerald-400',
            description: 'Creating secure APIs and scalable backend services.',
            skills: [
                'Node.js',
                'Express.js',
                'REST APIs',
                'JWT',
                'RBAC',
                'Socket.io',
            ],
        },
        {
            category: 'Data & AI',
            icon: BrainCircuit,
            color: 'text-violet-400',
            description: 'Data analysis, visualization and AI-powered applications.',
            skills: [
                'Python',
                'Pandas',
                'NumPy',
                'Scikit-learn',
                'Power BI',
                'OpenAI API',
            ],
        },
        {
            category: 'Developer Tools',
            icon: Wrench,
            color: 'text-orange-400',
            description: 'Tools I use for development, testing and deployment.',
            skills: [
                'Git',
                'GitHub',
                'VS Code',
                'Postman',
                'Figma',
                'MongoDB Compass',
            ],
        },
    ];

    const stats = [
        { value: '4+', label: 'Projects Built' },
        { value: '2', label: 'Internships Completed' },
        { value: '2027', label: 'Graduation Year' },
    ];

    return (
        <section id="skills" className="py-20 md:py-24 lg:py-28">
            <div className="container">
                {/* Heading */}
                <div className="mb-14 max-w-3xl">
                    <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.25em] text-blue-400">
                        <Sparkles size={14} />
                        Tech Stack
                    </span>

                    <h2 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                        Technologies I work with.
                    </h2>

                    <p className="mt-5 text-lg leading-8 text-slate-400">
                        My everyday toolkit for building scalable web applications,
                        backend APIs, AI-powered experiences and polished interfaces.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                    {skillGroups.map((group) => {
                        const Icon = group.icon;

                        return (
                            <article
                                key={group.category}
                                className="self-start rounded-3xl border border-slate-800 bg-[#0B1120]/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-[#111827]"
                            >
                                <div className="mb-6 flex items-center gap-4">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800 ring-1 ring-slate-700">
                                        <Icon size={22} className={group.color} />
                                    </div>

                                    <div>
                                        <h3 className="text-xl font-semibold text-white">
                                            {group.category}
                                        </h3>

                                        <p className="mt-1 text-sm text-slate-400">
                                            {group.description}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {group.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-sm text-slate-300 transition-all duration-200 hover:border-blue-500 hover:bg-blue-500/10 hover:text-blue-300"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* Stats */}
                <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-3">
                    {stats.map((stat) => (
                        <div
                            key={stat.label}
                            className="rounded-2xl border border-slate-800 bg-[#0B1120]/70 p-6"
                        >
                            <p className="text-4xl font-bold text-blue-400">{stat.value}</p>

                            <p className="mt-2 text-xs uppercase tracking-[0.25em] text-slate-500">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
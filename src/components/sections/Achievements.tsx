'use client';

import { motion } from 'framer-motion';
import {
    Trophy,
    Award,
    BriefcaseBusiness,
    Palette,
    ArrowUpRight,
} from 'lucide-react';

export function AchievementsSection() {
    const achievements = [
        {
            title: 'MSME Idea Hackathon 5.0',
            description:
                'Selected startup idea eligible for funding support of up to ₹13.99 Lakhs under the MSME innovation program.',
            icon: Trophy,
            color: 'text-yellow-400',
            tag: 'National Hackathon',
        },
        {
            title: 'AWS Solutions Architecture Virtual Experience',
            description:
                'Completed AWS virtual job simulation covering cloud architecture, scalability, and solution design principles.',
            icon: Award,
            color: 'text-orange-400',
            tag: 'Cloud Experience',
        },
        {
            title: 'Media Head — SIGCE',
            description:
                'Led the college newsletter and magazine team, managing content strategy, branding, and design coordination.',
            icon: BriefcaseBusiness,
            color: 'text-blue-400',
            tag: 'Leadership',
        },
        {
            title: 'Lead Designer — Technical Events',
            description:
                'Designed posters, branding assets, and social media creatives for multiple college technical events.',
            icon: Palette,
            color: 'text-pink-400',
            tag: 'Design',
        },
    ];

    return (
        <section
            id="achievements"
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
                        Achievements
                    </span>

                    <h2 className="mt-6 text-4xl font-bold text-white sm:text-5xl">
                        Milestones beyond academics.
                    </h2>

                    <p className="mt-5 text-lg leading-8 text-slate-400">
                        Hackathons, leadership roles, certifications, and experiences that
                        shaped my journey as a developer and designer.
                    </p>
                </motion.div>

                {/* Featured Achievement */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="mb-8 overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-r from-blue-600/10 via-[#08101F] to-[#08101F] p-8"
                >
                    <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                        <div>
                            <span className="mb-3 inline-flex rounded-full bg-yellow-400/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-yellow-300">
                                Featured Achievement
                            </span>

                            <h3 className="text-3xl font-bold text-white">
                                MSME Idea Hackathon 5.0
                            </h3>

                            <p className="mt-4 max-w-2xl text-lg leading-7 text-slate-300">
                                Our startup idea was shortlisted under the MSME Idea Hackathon
                                program with eligibility for funding support of up to{' '}
                                <span className="font-semibold text-white">₹13.99 Lakhs.</span>
                            </p>
                        </div>

                        <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-yellow-400/10">
                            <Trophy className="h-12 w-12 text-yellow-400" />
                        </div>
                    </div>
                </motion.div>

                {/* Achievement Cards */}
                <div className="grid gap-6 md:grid-cols-2">
                    {achievements.slice(1).map((achievement, index) => {
                        const Icon = achievement.icon;

                        return (
                            <motion.article
                                key={achievement.title}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.12 }}
                                whileHover={{ y: -4 }}
                                className="group rounded-3xl border border-slate-800 bg-[#08101F]/70 p-6 backdrop-blur-sm transition-all duration-300 hover:border-blue-500/40 hover:shadow-[0_0_35px_rgba(59,130,246,0.08)]"
                            >
                                <div className="mb-5 flex items-center justify-between">
                                    <div
                                        className={`flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800 ${achievement.color}`}
                                    >
                                        <Icon size={22} />
                                    </div>

                                    <span className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-400">
                                        {achievement.tag}
                                    </span>
                                </div>

                                <h3 className="text-xl font-semibold text-white">
                                    {achievement.title}
                                </h3>

                                <p className="mt-3 leading-7 text-slate-400">
                                    {achievement.description}
                                </p>

                                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-blue-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                    <span>Achievement</span>
                                    <ArrowUpRight size={16} />
                                </div>
                            </motion.article>
                        );
                    })}
                </div>

                {/* Bottom Numbers */}
                <div className="mt-16 grid gap-5 sm:grid-cols-3">
                    {[
                        { value: '4+', label: 'Leadership & Achievement Roles' },
                        { value: '₹13.99L', label: 'Maximum Funding Eligibility' },
                        { value: 'AWS', label: 'Cloud Architecture Experience' },
                    ].map((item) => (
                        <div
                            key={item.label}
                            className="rounded-2xl border border-slate-800 bg-[#08101F]/50 p-6"
                        >
                            <h4 className="text-3xl font-bold text-blue-400">{item.value}</h4>
                            <p className="mt-2 text-sm text-slate-500">{item.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
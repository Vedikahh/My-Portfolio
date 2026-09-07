'use client';

import { motion } from 'framer-motion';
import {
    GraduationCap,
    CalendarDays,
    Trophy,
    Building2,
} from 'lucide-react';

export function EducationSection() {
    return (
        <section
            id="education"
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
                        Education
                    </span>

                    <h2 className="mt-6 text-4xl font-bold text-white sm:text-5xl">
                        My academic journey.
                    </h2>

                    <p className="mt-5 text-lg leading-8 text-slate-400">
                        Pursuing Computer Engineering while building full-stack projects,
                        exploring AI, backend systems, and data analytics.
                    </p>
                </motion.div>

                {/* Main Card */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="overflow-hidden rounded-3xl border border-slate-800 bg-[#08101F]/70 backdrop-blur-sm"
                >
                    <div className="p-8 lg:p-10">
                        {/* Top */}
                        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                            <div className="flex items-start gap-5">
                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10">
                                    <GraduationCap className="h-8 w-8 text-blue-400" />
                                </div>

                                <div>
                                    <h3 className="text-3xl font-bold text-white">
                                        Bachelor of Engineering
                                    </h3>

                                    <p className="mt-2 text-lg text-blue-400">
                                        Computer Engineering
                                    </p>

                                    <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-400">
                                        <span className="flex items-center gap-2">
                                            <Building2 size={16} />
                                            Smt. Indira Gandhi College of Engineering
                                        </span>

                                        <span className="hidden text-slate-600 sm:block">•</span>

                                        <span>University of Mumbai</span>
                                    </div>
                                </div>
                            </div>

                            {/* Graduation Badge */}
                            <div className="rounded-2xl border border-blue-500/20 bg-blue-500/10 px-5 py-4">
                                <div className="flex items-center gap-2 text-blue-400">
                                    <CalendarDays size={16} />
                                    <span className="text-xs uppercase tracking-[0.2em]">
                                        Expected Graduation
                                    </span>
                                </div>

                                <h4 className="mt-2 text-3xl font-bold text-white">2027</h4>
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="my-8 h-px bg-slate-800" />

                        {/* Stats */}
                        <div className="grid gap-5 sm:grid-cols-3">
                            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
                                <p className="text-sm text-slate-400">Current CGPA</p>

                                <div className="mt-3 flex items-center gap-2">
                                    <Trophy className="text-yellow-400" size={18} />
                                    <h4 className="text-3xl font-bold text-white">8.70</h4>
                                </div>
                            </div>

                            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
                                <p className="text-sm text-slate-400">Degree</p>

                                <h4 className="mt-3 text-xl font-semibold text-white">
                                    B.E. Computer Engineering
                                </h4>
                            </div>

                            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
                                <p className="text-sm text-slate-400">Status</p>

                                <h4 className="mt-3 text-xl font-semibold text-emerald-400">
                                    Final Year Student
                                </h4>
                            </div>
                        </div>

                        {/* Progress */}
                        <div className="mt-10">
                            <div className="mb-3 flex items-center justify-between">
                                <span className="text-sm font-medium text-slate-300">
                                    Degree Progress
                                </span>

                                <span className="text-sm font-medium text-blue-400">75%</span>
                            </div>

                            <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: '75%' }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1 }}
                                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                                />
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

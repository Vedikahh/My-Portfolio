'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowRight } from 'lucide-react';
import Image from 'next/image';

export function HeroSection() {
    return (
        <section
            id="about"
            className="relative isolate flex min-h-screen items-center overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-24"
        >
            {/* Background Glow */}
            <div className="absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute left-1/2 top-32 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[120px]" />
                <div className="absolute right-0 bottom-10 h-[300px] w-[300px] rounded-full bg-cyan-500/5 blur-[100px]" />
            </div>

            <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 xl:px-16">
                <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
                    {/* LEFT */}
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="max-w-2xl"
                    >
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-emerald-400">
                            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                            Available for Internships • 2027 Graduate
                        </div>

                        {/* Heading */}
                        <div className="mt-8 space-y-4">
                            <h1 className="font-display text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
                                Vedika Bane
                            </h1>

                            <h2 className="text-2xl font-semibold text-blue-400 sm:text-3xl">
                                Full Stack Developer
                            </h2>
                        </div>

                        {/* Description */}
                        <p className="mt-8 max-w-xl text-lg leading-8 text-slate-400">
                            Computer Engineering student passionate about building{' '}
                            <span className="font-medium text-white">
                                scalable web applications, backend systems, and AI-powered
                                products.
                            </span>{' '}
                            Experienced with React, Node.js, MongoDB, Python, SQL, and OpenAI
                            APIs.
                        </p>

                        {/* Buttons */}
                        <div className="mt-10 flex flex-wrap gap-4">
                            <motion.a
                                href="#projects"
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-blue-500 hover:shadow-[0_0_24px_rgba(59,130,246,0.25)]"
                            >
                                View Projects
                                <ArrowRight size={18} />
                            </motion.a>

                            <motion.a
                                href="#contact"
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                className="inline-flex items-center rounded-xl border border-slate-700 bg-slate-900/40 px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-blue-500/40 hover:bg-slate-900/70"
                            >
                                Get in Touch
                            </motion.a>
                        </div>

                        {/* Social Icons */}
                        <div className="mt-10 flex items-center gap-4">
                            {[
                                {
                                    icon: Github,
                                    href: 'https://github.com/Vedikahh',
                                },
                                {
                                    icon: Linkedin,
                                    href: 'https://linkedin.com/in/vedika-bane-691998314',
                                },
                                {
                                    icon: Mail,
                                    href: 'mailto:vedikaybane@gmail.com',
                                },
                            ].map((item, i) => {
                                const Icon = item.icon;

                                return (
                                    <motion.a
                                        key={i}
                                        href={item.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ y: -3 }}
                                        className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/50 text-slate-300 transition-all hover:border-blue-500/40 hover:text-blue-400"
                                    >
                                        <Icon size={20} />
                                    </motion.a>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* RIGHT */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="flex justify-center lg:justify-end"
                    >
                        <div className="relative">
                            {/* Outer Glow */}
                            <div className="absolute inset-0 scale-110 rounded-full bg-blue-500/15 blur-3xl" />

                            {/* Decorative Ring */}
                            <div className="absolute inset-[-20px] rounded-full border border-blue-500/20" />

                            {/* Profile */}
                            <div className="relative h-72 w-72 overflow-hidden rounded-full border border-slate-700 bg-slate-900 shadow-[0_0_60px_rgba(59,130,246,0.15)] sm:h-80 sm:w-80 lg:h-[360px] lg:w-[360px]">
                                <Image
                                    src="/pixelpfp.png"
                                    alt="Vedika Bane"
                                    width={360}
                                    height={360}
                                    priority
                                    className="h-full w-full object-cover rounded-full"
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
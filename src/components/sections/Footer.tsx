'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

export function Footer() {
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        {
            icon: Github,
            href: 'https://github.com/Vedikahh',
            label: 'GitHub',
        },
        {
            icon: Linkedin,
            href: 'https://linkedin.com/in/vedika-bane-691998314',
            label: 'LinkedIn',
        },
        {
            icon: Mail,
            href: 'mailto:vedikaybane@gmail.com',
            label: 'Email',
        },
    ];

    return (
        <footer className="relative mt-24 bg-[#02040F]">
            {/* Gradient Divider */}
            <div className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-slate-700 to-transparent" />

            <div className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 lg:px-12 xl:px-16">
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between"
                >
                    {/* Left */}
                    <div>
                        <h3 className="text-2xl font-bold text-white">Vedika Bane</h3>

                        <p className="mt-2 text-slate-400">
                            Full Stack Developer · Mumbai, India
                        </p>

                        <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">
                            Building scalable web applications, backend systems, and AI-powered
                            products with modern technologies.
                        </p>
                    </div>

                    {/* Right - Social Icons */}
                    <div className="flex items-center gap-4">
                        {socialLinks.map((social, idx) => {
                            const Icon = social.icon;

                            return (
                                <motion.a
                                    key={idx}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ y: -3 }}
                                    whileTap={{ scale: 0.96 }}
                                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/40 text-slate-400 transition-all duration-300 hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-400"
                                    aria-label={social.label}
                                >
                                    <Icon size={19} />
                                </motion.a>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Bottom Divider */}
                <div className="my-8 h-px bg-slate-800" />

                {/* Bottom Row */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="flex flex-col gap-3 text-sm text-slate-500 md:flex-row md:items-center md:justify-between"
                >
                    <p>© {currentYear} Vedika Bane. All rights reserved.</p>

                    <div className="flex items-center gap-2">
                        <span>Built with</span>

                        <span className="text-slate-300">Next.js</span>

                        <span>•</span>

                        <span className="text-slate-300">Tailwind CSS</span>

                        <span>•</span>

                        <span className="text-slate-300">Framer Motion</span>

                        <Heart size={14} className="ml-1 text-blue-400" />
                    </div>
                </motion.div>
            </div>
        </footer>
    );
}
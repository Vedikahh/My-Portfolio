'use client';

import { motion } from 'framer-motion';
import {
    Mail,
    Github,
    Linkedin,
    ArrowUpRight,
    Send,
} from 'lucide-react';

export function ContactSection() {
    const contactMethods = [
        {
            label: 'Email',
            value: 'vedikaybane@gmail.com',
            href: 'mailto:vedikaybane@gmail.com',
            icon: Mail,
            color: 'text-red-400',
        },
        {
            label: 'GitHub',
            value: 'github.com/Vedikahh',
            href: 'https://github.com/Vedikahh',
            icon: Github,
            color: 'text-slate-300',
        },
        {
            label: 'LinkedIn',
            value: 'linkedin.com/in/vedika-bane-691998314',
            href: 'https://linkedin.com/in/vedika-bane-691998314',
            icon: Linkedin,
            color: 'text-blue-400',
        },
    ];

    return (
        <section
            id="contact"
            className="py-20 md:py-24 lg:py-28"
        >
            <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 xl:px-16">
                {/* Main CTA Card */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="overflow-hidden rounded-[32px] border border-blue-500/20 bg-gradient-to-br from-blue-600/10 via-[#08101F] to-[#020617] p-8 lg:p-12"
                >
                    <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
                        {/* Left Content */}
                        <div className="max-w-2xl">
                            <span className="inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.25em] text-blue-400">
                                Contact
                            </span>

                            <h2 className="mt-6 text-4xl font-bold text-white sm:text-5xl">
                                Let's build something together.
                            </h2>

                            <p className="mt-5 text-lg leading-8 text-slate-400">
                                I'm currently looking for internship and full-time opportunities
                                in Full Stack Development, Backend Engineering, and AI-powered
                                applications. If you have an opportunity or just want to connect,
                                I'd love to hear from you.
                            </p>

                            {/* CTA Button */}
                            <a
                                href="mailto:vedikaybane@gmail.com"
                                className="mt-8 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-blue-500"
                            >
                                <Send size={18} />
                                Send me an Email
                            </a>
                        </div>

                        {/* Right Info Card */}
                        <div className="rounded-3xl border border-slate-800 bg-slate-900/50 p-6 backdrop-blur-sm lg:w-[320px]">
                            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">
                                Based in
                            </p>

                            <h3 className="mt-2 text-2xl font-semibold text-white">
                                Mumbai, India
                            </h3>

                            <div className="mt-6 space-y-4 text-slate-300">
                                <div>
                                    <p className="text-xs text-slate-500">Email</p>
                                    <p className="text-sm">vedikaybane@gmail.com</p>
                                </div>

                                <div>
                                    <p className="text-xs text-slate-500">Availability</p>
                                    <p className="text-sm text-emerald-400">
                                        Open to Internships & New Grad Roles
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-slate-500">Response Time</p>
                                    <p className="text-sm">Usually within 24 hours</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Contact Links */}
                <div className="mt-12 grid gap-6 md:grid-cols-3">
                    {contactMethods.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.a
                                key={item.label}
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -4 }}
                                className="group rounded-3xl border border-slate-800 bg-[#08101F]/70 p-6 backdrop-blur-sm transition-all duration-300 hover:border-blue-500/40 hover:shadow-[0_0_30px_rgba(59,130,246,0.08)]"
                            >
                                <div className="flex items-center justify-between">
                                    <div
                                        className={`flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800 ${item.color}`}
                                    >
                                        <Icon size={22} />
                                    </div>

                                    <ArrowUpRight
                                        size={18}
                                        className="text-slate-500 transition group-hover:text-blue-400"
                                    />
                                </div>

                                <h3 className="mt-5 text-xl font-semibold text-white">
                                    {item.label}
                                </h3>

                                <p className="mt-2 text-sm text-slate-400 break-all">
                                    {item.value}
                                </p>
                            </motion.a>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
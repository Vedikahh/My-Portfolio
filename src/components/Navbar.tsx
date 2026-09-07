'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { label: 'About', href: '#about' },
        { label: 'Projects', href: '#projects' },
        { label: 'Experience', href: '#experience' },
        { label: 'Skills', href: '#skills' },
        { label: 'Contact', href: '#contact' },
    ];

    return (
        <motion.nav
            className={`fixed top-0 w-full z-50 transition-smooth ${isScrolled ? 'bg-background/80 backdrop-blur border-b border-border' : 'bg-transparent'
                }`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.3 }}
        >
            <div className="max-w-7xl mx-auto flex h-16 w-full items-center justify-between px-6 lg:px-8">
                {/* Logo */}
                <Link href="/" className="font-display font-bold text-lg">
                    Vedika Bane
                </Link>

                {/* Nav items */}
                <div className="hidden md:flex items-center gap-8">
                    {navItems.map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className="text-sm text-secondary hover:text-foreground transition-smooth"
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>

                {/* Resume button */}
                <a
                    href="/Vedika_Bane_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 text-sm font-medium border border-accent text-accent rounded hover:bg-accent/10 transition-smooth"
                >
                    Resume
                </a>
            </div>
        </motion.nav>
    );
}

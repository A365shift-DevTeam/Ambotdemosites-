import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface AmbotNavbarProps {
    logo?: string;
    links?: string[];
    ctaText?: string;
}

export default function AmbotNavbar({
    logo = 'AMBOT AI',
    links = ['Overview', 'Technology', 'Features'],
    ctaText = 'GET AMBOT',
}: AmbotNavbarProps) {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                    ? 'bg-deep-tech-dark/80 backdrop-blur-xl border-b border-white/5'
                    : 'bg-transparent'
                }`}
        >
            <nav className="max-w-[1400px] mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
                {/* Logo */}
                <a href="#" className="flex items-center gap-3 group">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-ambot-green to-ambot-blue flex items-center justify-center">
                        <span className="text-deep-tech-dark font-bold text-sm">A</span>
                    </div>
                    <span className="text-white font-bold text-lg tracking-tight font-display group-hover:text-ambot-green transition-colors">
                        {logo}
                    </span>
                </a>

                {/* Navigation Links */}
                <div className="hidden md:flex items-center gap-8">
                    {links.map((link) => (
                        <a
                            key={link}
                            href={`#${link.toLowerCase()}`}
                            className="text-white/60 text-sm font-medium hover:text-white transition-colors relative group"
                        >
                            {link}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-ambot-green to-ambot-blue group-hover:w-full transition-all duration-300" />
                        </a>
                    ))}
                </div>

                {/* CTA Button */}
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 py-2.5 rounded-full text-sm font-bold text-deep-tech-dark bg-gradient-to-r from-ambot-green to-ambot-blue hover:shadow-[0_0_30px_rgba(126,217,87,0.4)] transition-all duration-300"
                >
                    {ctaText}
                </motion.button>
            </nav>
        </motion.header>
    );
}

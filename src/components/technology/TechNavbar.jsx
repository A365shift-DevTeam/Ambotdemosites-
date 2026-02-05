import React from 'react';
import { motion } from 'framer-motion';

const TechNavbar = () => {
    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-12 py-6 mix-blend-difference text-white pointer-events-none"
        >
            {/* Company Branding */}
            <div className="flex items-center gap-2 pointer-events-auto">
                <div className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center">
                    <span className="font-bold text-xs tracking-tighter">A365</span>
                </div>
                <span className="text-sm md:text-base font-semibold tracking-wide uppercase font-manrope">
                    Ambot365 PC Assembly
                </span>
            </div>

            {/* Navigation Links - Minimal "Product Page" style */}
            <div className="hidden md:flex gap-8 text-xs font-medium tracking-widest uppercase pointer-events-auto">
                <button className="hover:text-cyan-400 transition-colors">Overview</button>
                <button className="hover:text-cyan-400 transition-colors">Architecture</button>
                <button className="hover:text-cyan-400 transition-colors">Specs</button>
            </div>

            {/* CTA */}
            <button className="pointer-events-auto px-5 py-2 text-xs font-bold bg-white text-black rounded-full hover:bg-cyan-400 hover:text-black transition-colors uppercase tracking-wider">
                Pre-Order
            </button>
        </motion.nav>
    );
};

export default TechNavbar;

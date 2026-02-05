'use client'
import { motion, useScroll, useTransform } from 'framer-motion'


export default function Navbar() {
    const { scrollY } = useScroll()

    // Fade in after scrolling 50px
    const opacity = useTransform(scrollY, [0, 50], [0, 1])
    const y = useTransform(scrollY, [0, 50], [-20, 0])

    return (
        <motion.nav
            style={{ opacity, y }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 glass-nav border-b border-white/5"
        >
            <div className="flex items-center gap-8">
                <span className="text-white font-semibold text-lg tracking-tight">Ambot AI</span>
                <div className="hidden md:flex items-center gap-6 text-sm font-medium text-white/70">
                    <a href="#" className="hover:text-white transition-colors">Overview</a>
                    <a href="#" className="hover:text-white transition-colors">Technology</a>
                    <a href="#" className="hover:text-white transition-colors">Automation</a>
                    <a href="#" className="hover:text-white transition-colors">Specs</a>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <a href="#" className="text-sm font-medium text-white/70 hover:text-white transition-colors hidden sm:block">
                    Contact
                </a>
                <button className="px-4 py-1.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-[--sony-blue] to-[--sony-cyan] shadow-[0_0_15px_rgba(0,214,255,0.3)] hover:shadow-[0_0_25px_rgba(0,214,255,0.5)] transition-shadow">
                    Get Started
                </button>
            </div>
        </motion.nav>
    )
}

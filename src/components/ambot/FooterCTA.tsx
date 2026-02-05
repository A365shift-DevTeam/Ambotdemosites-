import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import AmbotLogo from '../../assets/Ambot logo png.png';
import { ambotData } from '../../data/product';

export default function FooterCTA() {
    return (
        <section className="relative z-20 bg-[#050505] py-32 px-6 md:px-16 overflow-hidden">
            {/* Background gradient glow */}
            <div
                className="absolute inset-0 pointer-events-none opacity-30"
                style={{
                    background: 'radial-gradient(ellipse at center top, rgba(126, 217, 87, 0.15) 0%, rgba(46, 197, 255, 0.1) 30%, transparent 60%)',
                }}
            />

            <div className="max-w-[1000px] mx-auto text-center relative">
                {/* The AMBOT lands here - final resting position */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 50 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
                    className="mb-12 flex justify-center"
                >
                    <div className="relative">
                        {/* Glow behind bot */}
                        <div
                            className="absolute inset-0 blur-3xl opacity-40"
                            style={{
                                background: 'radial-gradient(circle, #7ED957 0%, #2EC5FF 50%, transparent 70%)',
                                transform: 'scale(1.8)',
                            }}
                        />
                        <img
                            src={AmbotLogo}
                            alt="AMBOT AI"
                            className="relative z-10 max-h-[40vh] w-auto object-contain drop-shadow-2xl"
                            style={{
                                filter: 'drop-shadow(0 0 50px rgba(126, 217, 87, 0.4))',
                            }}
                        />
                    </div>
                </motion.div>

                {/* Final Tagline */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                >
                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 font-display tracking-tight">
                        {ambotData.finalTagline.split('. ').map((word, index) => (
                            <span key={index}>
                                <span className={index === 0 ? 'text-ambot-green' : index === 1 ? 'text-ambot-blue' : 'text-white'}>
                                    {word}{index < 2 ? '.' : ''}
                                </span>
                                {index < 2 && <br className="hidden md:block" />}
                                {index < 2 && ' '}
                            </span>
                        ))}
                    </h2>

                    <p className="text-white/50 text-lg md:text-xl mb-12 max-w-xl mx-auto">
                        Join thousands of teams already automating their future with AMBOT AI.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.98 }}
                            className="group px-10 py-5 rounded-full text-lg font-bold text-deep-tech-dark bg-gradient-to-r from-ambot-green to-ambot-blue shadow-[0_0_40px_rgba(126,217,87,0.3)] hover:shadow-[0_0_60px_rgba(126,217,87,0.5)] transition-all duration-300 flex items-center gap-3"
                        >
                            <span>Get Started Free</span>
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.98 }}
                            className="px-10 py-5 rounded-full text-lg font-medium text-white border border-white/20 hover:border-white/40 hover:bg-white/5 transition-all duration-300"
                        >
                            Watch Demo
                        </motion.button>
                    </div>
                </motion.div>
            </div>

            {/* Footer */}
            <footer className="mt-32 pt-8 border-t border-white/5">
                <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-white/30 text-sm">
                        © {new Date().getFullYear()} AMBOT AI. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        {['Privacy', 'Terms', 'Contact'].map((link) => (
                            <a
                                key={link}
                                href="#"
                                className="text-white/30 text-sm hover:text-white/60 transition-colors"
                            >
                                {link}
                            </a>
                        ))}
                    </div>
                </div>
            </footer>
        </section>
    );
}

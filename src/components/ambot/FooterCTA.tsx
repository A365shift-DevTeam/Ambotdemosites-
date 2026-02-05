import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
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

            <div className="max-w-[1400px] mx-auto relative px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className=""
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        Ready to automate your future?
                    </h2>
                    <p className="text-white/50 text-xl mb-12">
                        Get started with Ambot today.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button className="px-10 py-5 rounded-full text-lg font-bold text-deep-tech-dark bg-gradient-to-r from-ambot-green to-ambot-blue shadow-[0_0_30px_rgba(126,217,87,0.3)] hover:shadow-[0_0_50px_rgba(126,217,87,0.5)] transition-all duration-300">
                            Get Started Now
                        </button>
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

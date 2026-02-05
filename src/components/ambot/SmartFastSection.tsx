import React from 'react';
import { motion } from 'framer-motion';
import { ambotData } from '../../data/product';

export default function SmartFastSection() {
    return (
        <section className="relative z-10 py-32 px-6 md:px-16 overflow-hidden bg-[#050505]">
            <div className="max-w-[1400px] mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-5xl md:text-7xl lg:text-9xl font-bold text-white mb-8 font-display tracking-tight leading-none uppercase">
                        {ambotData.finalTagline.split('. ').map((word, index) => (
                            <span key={index} className="inline-block mr-4 md:mr-8 last:mr-0">
                                <span className={
                                    index === 0 ? 'text-transparent bg-clip-text bg-gradient-to-r from-ambot-green to-emerald-400' :
                                        index === 1 ? 'text-transparent bg-clip-text bg-gradient-to-r from-ambot-blue to-cyan-400' :
                                            'text-white'
                                }>
                                    {word}{index < 2 ? '' : ''}
                                </span>
                                {index < 2 && <span className="text-white/20">.</span>}
                            </span>
                        ))}
                    </h2>

                    <div className="h-1 w-32 mx-auto bg-gradient-to-r from-ambot-green to-ambot-blue rounded-full mb-12" />

                    <p className="text-white/60 text-xl md:text-2xl max-w-3xl mx-auto font-light leading-relaxed">
                        Experience the next evolution of intelligent automation.
                        Designed to be your silent partner in success.
                    </p>
                </motion.div>
            </div>

            {/* Background elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl max-h-screen opacity-20 pointer-events-none">
                <div className="w-full h-full bg-gradient-to-r from-ambot-green/20 to-ambot-blue/20 blur-[120px] rounded-full" />
            </div>
        </section>
    );
}

import React from 'react';
import { motion, useTransform, MotionValue } from 'framer-motion';
import { ambotData } from '../../data/product';

interface TextOverlaysProps {
    scrollYProgress: MotionValue<number>;
}

export default function TextOverlays({ scrollYProgress }: TextOverlaysProps) {
    return (
        <div className="absolute inset-0 pointer-events-none">
            {/* HERO - Meet AMBOT 0-15% */}
            <Section range={[0, 0.15]} progress={scrollYProgress} align="center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="flex flex-col items-center"
                >
                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-white mb-4 drop-shadow-2xl font-display">
                        <span className="bg-gradient-to-r from-ambot-green to-ambot-blue bg-clip-text text-transparent">
                            AMBOT
                        </span>
                    </h1>
                    <p className="text-xl md:text-2xl text-white/80 font-medium tracking-wide">
                        {ambotData.tagline}
                    </p>
                    <div className="mt-6 flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-ambot-green animate-pulse" />
                        <span className="text-sm text-white/40 uppercase tracking-[0.3em]">
                            Scroll to explore
                        </span>
                    </div>
                </motion.div>
            </Section>

            {/* DESIGNED TO THINK 15-35% */}
            <Section range={[0.15, 0.35]} progress={scrollYProgress} align="left">
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight font-display">
                    Designed <br />
                    <span className="text-ambot-green">to Think.</span>
                </h2>
                <div className="h-1 w-24 bg-gradient-to-r from-ambot-green to-ambot-blue mb-6 rounded-full" />
                <p className="text-lg md:text-xl text-white/70 max-w-lg mb-4 leading-relaxed">
                    Neural networks, adaptive logic, and optimized workflows deliver instant results.
                </p>
                <p className="text-sm text-white/40 tracking-wide">
                    Every process is tuned for speed, accuracy, and reliability.
                </p>
            </Section>

            {/* BUILT TO EXECUTE 35-50% */}
            <Section range={[0.35, 0.50]} progress={scrollYProgress} align="right">
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 text-right leading-tight font-display">
                    Built <br />
                    <span className="text-ambot-blue">to Execute.</span>
                </h2>
                <div className="flex flex-col items-end gap-3 text-right">
                    <FeatureItem color="ambot-green">
                        Multi-modal analysis processing inputs in real-time
                    </FeatureItem>
                    <FeatureItem color="ambot-blue">
                        Dynamic learning adjusts to your business needs
                    </FeatureItem>
                    <FeatureItem color="ambot-green">
                        Errors, delays, and friction fade away
                    </FeatureItem>
                </div>
            </Section>

            {/* YOUR DIGITAL CO-PILOT 50-60% */}
            <Section range={[0.50, 0.60]} progress={scrollYProgress} align="center">
                <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 font-display">
                    Your Digital
                    <br />
                    <span className="bg-gradient-to-r from-ambot-green via-ambot-blue to-ambot-green bg-clip-text text-transparent">
                        Co-Pilot.
                    </span>
                </h2>
                <p className="text-xl text-white/60 mb-8 max-w-2xl mx-auto">
                    AMBOT AI. Designed for growth, crafted for impact.
                </p>
                <button className="pointer-events-auto px-10 py-5 rounded-full text-lg font-bold text-deep-tech-dark bg-gradient-to-r from-ambot-green to-ambot-blue shadow-[0_0_40px_rgba(126,217,87,0.4)] hover:shadow-[0_0_60px_rgba(126,217,87,0.6)] hover:scale-105 transition-all duration-300">
                    Experience AMBOT
                </button>
            </Section>
        </div>
    );
}

interface SectionProps {
    range: [number, number];
    progress: MotionValue<number>;
    children: React.ReactNode;
    align: 'left' | 'center' | 'right';
}

function Section({ range, progress, children, align }: SectionProps) {
    const opacity = useTransform(
        progress,
        [range[0], range[0] + 0.03, range[1] - 0.03, range[1]],
        [0, 1, 1, 0]
    );

    const y = useTransform(
        progress,
        [range[0], range[0] + 0.03, range[1] - 0.03, range[1]],
        [60, 0, 0, -60]
    );

    const scale = useTransform(
        progress,
        [range[0], range[0] + 0.03, range[1] - 0.03, range[1]],
        [0.95, 1, 1, 0.95]
    );

    const alignments = {
        left: 'items-start text-left pl-8 md:pl-16 lg:pl-32',
        center: 'items-center text-center px-4',
        right: 'items-end text-right pr-8 md:pr-16 lg:pr-32',
    };

    return (
        <motion.div
            style={{ opacity, y, scale }}
            className={`absolute inset-0 flex flex-col justify-center ${alignments[align]}`}
        >
            {children}
        </motion.div>
    );
}

interface FeatureItemProps {
    children: React.ReactNode;
    color: 'ambot-green' | 'ambot-blue';
}

function FeatureItem({ children, color }: FeatureItemProps) {
    const borderColor = color === 'ambot-green' ? 'border-ambot-green' : 'border-ambot-blue';

    return (
        <p className={`text-lg text-white/80 border-r-2 ${borderColor} pr-4 py-1`}>
            {children}
        </p>
    );
}

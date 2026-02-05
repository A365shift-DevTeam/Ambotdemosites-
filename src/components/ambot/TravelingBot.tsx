import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import AmbotLogo from '../../assets/Ambot logo png.png';

interface TravelingBotProps {
    sequenceComplete: boolean;
}

export default function TravelingBot({ sequenceComplete }: TravelingBotProps) {
    const { scrollYProgress } = useScroll();

    // Visibility: hidden during canvas phase (0-50%), fades in after
    const opacity = useTransform(
        scrollYProgress,
        [0.48, 0.52, 0.95, 1],
        [0, 1, 1, 1]
    );

    // Rotation: subtle weighted movement
    // 0.5-0.6: 0deg (entering)
    // 0.6-0.8: rotate slightly left (-10deg)
    // 0.8-0.95: rotate slightly right (+10deg)
    // 0.95-1: return to 0deg (final landing)
    const rotate = useTransform(
        scrollYProgress,
        [0.5, 0.6, 0.7, 0.8, 0.9, 0.95, 1],
        [0, -5, -10, 5, 10, 5, 0]
    );

    // Horizontal translation: floating zig-zag
    // 0.6-0.8: translate 20% left
    // 0.8-0.95: translate to the right
    // 0.95-1: center (0%)
    const x = useTransform(
        scrollYProgress,
        [0.5, 0.6, 0.7, 0.8, 0.85, 0.95, 1],
        ['0%', '-10%', '-20%', '5%', '15%', '5%', '0%']
    );

    // Vertical position: slight floating effect
    const y = useTransform(
        scrollYProgress,
        [0.5, 0.6, 0.7, 0.8, 0.9, 0.95, 1],
        ['0%', '-5%', '0%', '5%', '-3%', '0%', '0%']
    );

    // Scale: grows slightly at the end for hero moment
    const scale = useTransform(
        scrollYProgress,
        [0.5, 0.6, 0.95, 1],
        [0.9, 1, 1, 1.1]
    );

    return (
        <motion.div
            className="fixed pointer-events-none z-40"
            style={{
                opacity,
                top: '50%',
                left: '50%',
                translateX: '-50%',
                translateY: '-50%',
                x,
                y,
                rotate,
                scale,
            }}
        >
            <div
                className="relative flex items-center justify-center"
                style={{
                    maxHeight: '55vh',
                    width: 'auto',
                }}
            >
                {/* Glow effect behind the bot */}
                <div
                    className="absolute inset-0 blur-3xl opacity-30"
                    style={{
                        background: 'radial-gradient(circle, #7ED957 0%, #2EC5FF 50%, transparent 70%)',
                        transform: 'scale(1.5)',
                    }}
                />

                {/* AMBOT Logo */}
                <motion.img
                    src={AmbotLogo}
                    alt="AMBOT AI"
                    className="relative z-10 drop-shadow-2xl"
                    style={{
                        maxHeight: '55vh',
                        width: 'auto',
                        objectFit: 'contain',
                        filter: 'drop-shadow(0 0 30px rgba(126, 217, 87, 0.3))',
                    }}
                />
            </div>
        </motion.div>
    );
}

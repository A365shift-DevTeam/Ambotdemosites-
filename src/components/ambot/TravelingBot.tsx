import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import AmbotLogo from '../../assets/Ambot logo png.png';

interface TravelingBotProps {
    sequenceComplete: boolean;
}

export default function TravelingBot({ sequenceComplete }: TravelingBotProps) {
    const { scrollYProgress } = useScroll();

    // Visibility: Hidden during canvas phase (0-50%), visible during bots, strictly hidden for Technology
    // Extended visibility to 0.99 to match Bot 8 position
    const opacity = useTransform(
        scrollYProgress,
        [0, 0.45, 0.5, 0.98, 1.0],
        [0, 0, 1, 1, 0]
    );

    // Responsive ZigZag Steps
    // Corrected Flow: Starts directly at First Bot (Left) instead of flying in.
    // Evenly distributed 8 steps from 0.50 to 0.99 to fix alignment for Bots 6, 7, 8.
    const x = useTransform(
        scrollYProgress,
        // Steps correspond to Bot 1 (0.50) through Bot 8 (0.99)
        [0.50, 0.57, 0.64, 0.71, 0.78, 0.85, 0.92, 0.99],
        [
            'calc(-1 * min(25vw, 360px))', // Bot 1 (Left) - START HERE
            'calc(1 * min(25vw, 360px))',  // Bot 2 (Right)
            'calc(-1 * min(25vw, 360px))', // Bot 3 (Left)
            'calc(1 * min(25vw, 360px))',  // Bot 4 (Right)
            'calc(-1 * min(25vw, 360px))', // Bot 5 (Left)
            'calc(1 * min(25vw, 360px))',  // Bot 6 (Right)
            'calc(-1 * min(25vw, 360px))', // Bot 7 (Left)
            'calc(1 * min(25vw, 360px))'   // Bot 8 (Right)
        ]
    );

    // Rotation: Syncs with X movement
    const rotate = useTransform(
        scrollYProgress,
        [0.50, 0.57, 0.64, 0.71, 0.78, 0.85, 0.92, 0.99],
        [-10, 10, -10, 10, -10, 10, -10, 10]
    );

    // Vertical Position
    const y = useTransform(
        scrollYProgress,
        [0.5, 0.7, 0.9],
        ['0%', '-5%', '0%']
    );

    // Scale
    const scale = useTransform(
        scrollYProgress,
        [0.5, 0.9],
        [1, 1]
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
                    width: 'auto',
                }}
            >
                {/* Glow effect behind the bot */}
                <div
                    className="absolute inset-0 blur-3xl opacity-30"
                    style={{
                        background: 'radial-gradient(circle, #7ED957 0%, #2EC5FF 50%, transparent 70%)',
                        transform: 'scale(1.2)',
                    }}
                />

                {/* AMBOT Logo */}
                <motion.img
                    src={AmbotLogo}
                    alt="AMBOT AI"
                    className="relative z-10 drop-shadow-2xl"
                    style={{
                        width: '280px', // Exact match
                        height: 'auto',
                        objectFit: 'contain',
                        filter: 'drop-shadow(0 0 30px rgba(126, 217, 87, 0.3))',
                    }}
                />
            </div>
        </motion.div>
    );
}

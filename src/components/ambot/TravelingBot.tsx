import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import AmbotLogo from '../../assets/Ambot logo png.png';

interface TravelingBotProps {
    sequenceComplete: boolean;
}

export default function TravelingBot({ sequenceComplete }: TravelingBotProps) {
    const { scrollYProgress } = useScroll();

    // Visibility: Hidden during canvas phase (0-50%), visible through all 8 bots
    // Bot stays visible through entire journey, including behind glassmorphic content
    const opacity = useTransform(
        scrollYProgress,
        [0, 0.45, 0.5, 0.95, 1.0],
        [0, 0, 1, 1, 0]
    );

    // Responsive ZigZag Steps through BotShowcase section
    // Then moves to center for hero moment at CTA
    const x = useTransform(
        scrollYProgress,
        [0.50, 0.57, 0.64, 0.71, 0.78, 0.85, 0.92, 0.96, 1.0],
        [
            'calc(-1 * min(25vw, 360px))', // Bot 1 (Left)
            'calc(1 * min(25vw, 360px))',  // Bot 2 (Right)
            'calc(-1 * min(25vw, 360px))', // Bot 3 (Left)
            'calc(1 * min(25vw, 360px))',  // Bot 4 (Right)
            'calc(-1 * min(25vw, 360px))', // Bot 5 (Left)
            'calc(1 * min(25vw, 360px))',  // Bot 6 (Right)
            'calc(-1 * min(25vw, 360px))', // Bot 7 (Left)
            'calc(1 * min(25vw, 360px))',  // Bot 8 (Right)
            '0px'                           // Hero moment - center
        ]
    );

    // Rotation: Syncs with X movement, resets to 0 at hero moment
    const rotate = useTransform(
        scrollYProgress,
        [0.50, 0.57, 0.64, 0.71, 0.78, 0.85, 0.92, 0.96, 1.0],
        [-10, 10, -10, 10, -10, 10, -10, 10, 0]
    );

    // Vertical Position - slight float effect
    const y = useTransform(
        scrollYProgress,
        [0.5, 0.7, 0.9, 1.0],
        ['0%', '-5%', '0%', '-10%']
    );

    // Scale: Normal during journey, scales up for hero moment
    const scale = useTransform(
        scrollYProgress,
        [0.5, 0.92, 1.0],
        [1, 1, 1.15]
    );

    // Dynamic z-index: Low during content journey, high at hero moment
    // z-10 behind content, z-50 at hero moment
    const zIndex = useTransform(
        scrollYProgress,
        [0, 0.94, 0.96],
        [10, 10, 50]
    );

    return (
        <motion.div
            className="fixed pointer-events-none"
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
                zIndex,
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
                        transform: 'scale(1.5)',
                    }}
                />

                {/* AMBOT Logo */}
                <motion.img
                    src={AmbotLogo}
                    alt="AMBOT AI"
                    className="relative z-10 drop-shadow-2xl"
                    style={{
                        width: '280px',
                        height: 'auto',
                        objectFit: 'contain',
                        filter: 'drop-shadow(0 0 40px rgba(126, 217, 87, 0.4))',
                    }}
                />
            </div>
        </motion.div>
    );
}

import React from 'react';
import { motion, useTransform } from 'framer-motion';

const Section = ({ progress, start, end, title, subtitle, position = 'center' }) => {
    // Fade in/out logic
    const range = end - start;
    const fadeDuration = range * 0.2;

    // Smooth fade in/out
    const opacity = useTransform(
        progress,
        [start, start + fadeDuration, end - fadeDuration, end],
        [0, 1, 1, 0]
    );

    // Subtle drift
    const y = useTransform(
        progress,
        [start, end],
        [20, -20]
    );

    // Positioning Classes
    // To avoid "distrapping" the image, we move text to corners or sides.
    const positionClasses = {
        'center': 'justify-center items-center text-center',
        'bottom-left': 'justify-end items-start text-left pb-32 pl-12',
        'bottom-right': 'justify-end items-end text-right pb-32 pr-12',
        'top-left': 'justify-start items-start text-left pt-32 pl-12',
        'center-left': 'justify-center items-start text-left pl-20',
        'center-right': 'justify-center items-end text-right pr-20',
    };

    const wrapperClass = positionClasses[position] || positionClasses['center'];

    return (
        <motion.div
            style={{ opacity, y, display: opacity === 0 ? 'none' : 'flex' }}
            className={`absolute top-0 left-0 w-full h-full flex flex-col pointer-events-none z-10 px-4 md:px-0 ${wrapperClass}`}
        >
            <div className="max-w-xl backdrop-blur-sm bg-black/20 p-6 rounded-lg border-l-2 border-[#00f0ff] pl-6 md:p-8">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-2 tracking-tighter shadow-black drop-shadow-lg" style={{ fontFamily: "'Cinzel', serif" }}>
                    {title}
                </h2>
                <p className="text-lg md:text-xl text-gray-200 font-medium leading-relaxed drop-shadow-md" style={{ fontFamily: "'Manrope', sans-serif" }}>
                    {subtitle}
                </p>
            </div>
        </motion.div>
    );
};

const ScrollOverlay = ({ progress }) => {
    return (
        <>
            {/* Scene 1: Hero - Bottom Left to avoid covering the tower */}
            <Section
                progress={progress}
                start={0}
                end={0.15}
                title="Engineered for the future."
                subtitle="Precision hardware meeting next-gen demands."
                position="bottom-left"
            />

            {/* Scene 2: Monitor Opens - Top Left (Monitor is usually high) or Center Right */}
            <Section
                progress={progress}
                start={0.15}
                end={0.35}
                title="Every layer refined."
                subtitle="Advanced display architecture."
                position="center-right"
            />

            {/* Scene 3: CPU Reveal - Center Left (Internals on right usually) */}
            <Section
                progress={progress}
                start={0.35}
                end={0.60}
                title="Power, architected."
                subtitle="Thermal efficiency utilizing vapor chambers."
                position="center-left"
            />

            {/* Scene 4: Exploded View - Bottom Right (Keep center clear for explosion) */}
            <Section
                progress={progress}
                start={0.60}
                end={0.85}
                title="Built for Speed."
                subtitle="Each component optimized for zero latency."
                position="bottom-right"
            />

            {/* Scene 5: Reassembly - Center (Final Product) */}
            <Section
                progress={progress}
                start={0.88}
                end={1.0}
                title="Performance, Perfected."
                subtitle={<span className="block mt-4 text-sm text-gray-400">Scroll to explore specifications</span>}
                position="center"
            />
        </>
    );
};

export default ScrollOverlay;

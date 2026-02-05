import React, { useEffect } from 'react';
import { gsap } from 'gsap/all';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const FurnitureOverlay = () => {
    // Get scroll progress for text animations (similar to Perfume)
    const { scrollYProgress } = useScroll();
    const smoothProgress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

    // Text Animations - matching Perfume timing
    const textOpacity = useTransform(smoothProgress, [0, 0.1], [1, 0]);
    const text2Opacity = useTransform(smoothProgress, [0.2, 0.3, 0.5, 0.6], [0, 1, 1, 0]);
    const text3Opacity = useTransform(smoothProgress, [0.7, 0.8], [0, 1]);
    const textY = useTransform(smoothProgress, [0, 0.1], [0, -50]);

    useEffect(() => {
        const sections = document.querySelectorAll('.section-content');

        sections.forEach((section) => {
            gsap.to(section, {
                opacity: 1,
                y: 0,
                duration: 1.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: section,
                    start: "top 75%",
                    end: "bottom 25%",
                    toggleActions: "play reverse play reverse"
                }
            });
        });
    }, []);

    return (
        <div className="absolute top-0 left-0 w-full z-10">
            {/* Text Overlay Container - same structure as Perfume Hero */}
            <div className="text-overlay" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '400vh', pointerEvents: 'none' }}>

                {/* HERO TEXT - Left aligned like Perfume */}
                <motion.div
                    style={{
                        opacity: textOpacity,
                        y: textY,
                        position: 'absolute',
                        left: '4rem',
                        top: '22vh',
                        maxWidth: '500px',
                        textAlign: 'left',
                        zIndex: 20,
                        pointerEvents: 'none'
                    }}
                >
                    <h1 style={{
                        fontFamily: "'Cinzel', serif",
                        fontSize: '5rem',
                        lineHeight: 1.1,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        fontWeight: 500,
                        marginBottom: '1.5rem',
                        background: 'linear-gradient(135deg, #fff 0%, #a2bba9 100%)',
                        WebkitBackgroundClip: 'text',
                        backgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        THE<br />RESIDENCE
                    </h1>
                    <p style={{
                        fontFamily: "'Manrope', sans-serif",
                        fontSize: '1.1rem',
                        letterSpacing: '0.02em',
                        color: 'rgba(138, 154, 144, 1)',
                        lineHeight: 1.6,
                        maxWidth: '90%'
                    }}>
                        The Essence of Modern Living
                    </p>
                </motion.div>

                {/* SECOND TEXT BLOCK */}
                <motion.div
                    style={{
                        opacity: text2Opacity,
                        position: 'absolute',
                        left: '4rem',
                        top: '42vh',
                        maxWidth: '500px',
                        textAlign: 'left',
                        zIndex: 20,
                        pointerEvents: 'none'
                    }}
                >
                    <h2 style={{
                        fontFamily: "'Cinzel', serif",
                        fontSize: '2.5rem',
                        marginBottom: '1rem',
                        color: '#6B8E78',
                        fontWeight: 400
                    }}>
                        Architectural Precision
                    </h2>
                    <p style={{
                        fontFamily: "'Manrope', sans-serif",
                        fontSize: '1.1rem',
                        letterSpacing: '0.02em',
                        color: 'rgba(138, 154, 144, 1)',
                        lineHeight: 1.6
                    }}>
                        Spaces designed to inspire.
                    </p>
                </motion.div>

                {/* THIRD TEXT BLOCK */}
                <motion.div
                    style={{
                        opacity: text3Opacity,
                        position: 'absolute',
                        left: '4rem',
                        top: '62vh',
                        maxWidth: '500px',
                        textAlign: 'left',
                        zIndex: 20,
                        pointerEvents: 'auto'
                    }}
                >
                    <h2 style={{
                        fontFamily: "'Cinzel', serif",
                        fontSize: '2.5rem',
                        marginBottom: '1rem',
                        color: '#6B8E78',
                        fontWeight: 400
                    }}>
                        Live Beautifully
                    </h2>
                    <button style={{
                        marginTop: '2.5rem',
                        padding: '1rem 2.5rem',
                        background: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid #6B8E78',
                        color: '#EAEAEA',
                        fontFamily: "'Cinzel', serif",
                        fontSize: '0.9rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em',
                        cursor: 'pointer',
                        pointerEvents: 'auto',
                        transition: 'all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)',
                        backdropFilter: 'blur(5px)'
                    }}>
                        Book a Tour
                    </button>
                </motion.div>
            </div>

            {/* Spacer for the scroll sequence */}
            <div style={{ height: '400vh' }}></div>
        </div>
    );
};

export default FurnitureOverlay;

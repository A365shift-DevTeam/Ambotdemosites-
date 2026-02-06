import React from 'react';
import { motion, useTransform } from 'framer-motion';

/**
 * FerrariExperience - Premium HUD overlay for Ferrari scrollytelling
 * Designed with Orbitron-style typography and Ferrari's iconic aesthetic
 */
const FerrariExperience = ({ scrollYProgress }) => {
    // Phase transitions based on scroll progress
    // 0% - 33%: Hero phase
    // 33% - 66%: Design phase  
    // 66% - 100%: Engine phase

    const heroOpacity = useTransform(scrollYProgress, [0, 0.25, 0.33], [1, 1, 0]);
    const designOpacity = useTransform(scrollYProgress, [0.28, 0.35, 0.60, 0.66], [0, 1, 1, 0]);
    const engineOpacity = useTransform(scrollYProgress, [0.60, 0.68, 1], [0, 1, 1]);

    // Progress indicator
    const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

    return (
        <div
            className="fixed inset-0 pointer-events-none"
            style={{ zIndex: 10 }}
        >
            {/* Top HUD Bar */}
            <div className="absolute top-20 left-0 right-0 px-12">
                <div className="flex items-center justify-between">
                    {/* Ferrari Logo/Brand */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        style={{
                            fontFamily: "'Orbitron', sans-serif",
                            fontSize: '0.75rem',
                            letterSpacing: '0.3em',
                            color: 'rgba(255, 215, 0, 0.8)'
                        }}
                    >
                        FERRARI • PRANCING HORSE
                    </motion.div>

                    {/* Year Badge */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        style={{
                            fontFamily: "'Rajdhani', sans-serif",
                            fontSize: '0.7rem',
                            letterSpacing: '0.2em',
                            color: 'rgba(255, 255, 255, 0.5)',
                            border: '1px solid rgba(255, 215, 0, 0.3)',
                            padding: '0.5rem 1rem'
                        }}
                    >
                        EST. 1947
                    </motion.div>
                </div>
            </div>

            {/* HERO PHASE (0% - 33%) */}
            <motion.div
                style={{ opacity: heroOpacity }}
                className="absolute inset-0 flex items-center"
            >
                <div className="px-12 max-w-3xl">
                    {/* Model Name */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 1 }}
                    >
                        <div style={{
                            fontFamily: "'Orbitron', sans-serif",
                            fontSize: 'clamp(3rem, 8vw, 6rem)',
                            fontWeight: 700,
                            letterSpacing: '0.05em',
                            color: '#FFFFFF',
                            lineHeight: 1,
                            textShadow: '0 0 60px rgba(255, 215, 0, 0.3)'
                        }}>
                            FERRARI
                        </div>
                        <div style={{
                            fontFamily: "'Orbitron', sans-serif",
                            fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
                            fontWeight: 400,
                            letterSpacing: '0.2em',
                            color: '#FFD700',
                            marginTop: '0.5rem'
                        }}>
                            SF90 STRADALE
                        </div>
                    </motion.div>

                    {/* Price Tag */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8, duration: 1 }}
                        style={{
                            marginTop: '2rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1.5rem'
                        }}
                    >
                        <div style={{
                            fontFamily: "'Rajdhani', sans-serif",
                            fontSize: '0.8rem',
                            letterSpacing: '0.15em',
                            color: 'rgba(255, 255, 255, 0.4)',
                            textTransform: 'uppercase'
                        }}>
                            Starting at
                        </div>
                        <div style={{
                            fontFamily: "'Orbitron', sans-serif",
                            fontSize: '1.8rem',
                            color: '#FFD700',
                            fontWeight: 500
                        }}>
                            €507,000
                        </div>
                    </motion.div>

                    {/* CTA Button */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1, duration: 0.8 }}
                        className="pointer-events-auto"
                        style={{ marginTop: '2.5rem' }}
                    >
                        <button style={{
                            fontFamily: "'Rajdhani', sans-serif",
                            fontSize: '0.85rem',
                            letterSpacing: '0.25em',
                            textTransform: 'uppercase',
                            padding: '1rem 2.5rem',
                            background: 'transparent',
                            border: '1px solid rgba(255, 215, 0, 0.6)',
                            color: '#FFD700',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease'
                        }}>
                            Configure Yours
                        </button>
                    </motion.div>
                </div>
            </motion.div>

            {/* DESIGN PHASE (33% - 66%) */}
            <motion.div
                style={{ opacity: designOpacity }}
                className="absolute inset-0 flex items-center justify-end"
            >
                <div className="px-12 max-w-xl text-right">
                    <motion.div>
                        <div style={{
                            fontFamily: "'Orbitron', sans-serif",
                            fontSize: '0.7rem',
                            letterSpacing: '0.4em',
                            color: 'rgba(255, 215, 0, 0.6)',
                            marginBottom: '1rem'
                        }}>
                            01 — DESIGN
                        </div>
                        <div style={{
                            fontFamily: "'Orbitron', sans-serif",
                            fontSize: 'clamp(2rem, 4vw, 3rem)',
                            fontWeight: 600,
                            color: '#FFFFFF',
                            lineHeight: 1.2
                        }}>
                            AERO DYNAMICS
                        </div>
                        <div style={{
                            fontFamily: "'Rajdhani', sans-serif",
                            fontSize: '1rem',
                            color: 'rgba(255, 255, 255, 0.6)',
                            lineHeight: 1.8,
                            marginTop: '1.5rem',
                            maxWidth: '400px',
                            marginLeft: 'auto'
                        }}>
                            Every curve sculpted in the wind tunnel. Active aerodynamics
                            generate up to 390 kg of downforce at 250 km/h.
                        </div>
                    </motion.div>

                    {/* Design Specs */}
                    <div style={{
                        marginTop: '2rem',
                        display: 'flex',
                        gap: '2rem',
                        justifyContent: 'flex-end'
                    }}>
                        {[
                            { value: '0.36', label: 'Cd' },
                            { value: '390', label: 'KG DOWNFORCE' }
                        ].map((spec, i) => (
                            <div key={i} style={{ textAlign: 'center' }}>
                                <div style={{
                                    fontFamily: "'Orbitron', sans-serif",
                                    fontSize: '1.5rem',
                                    color: '#FFD700'
                                }}>
                                    {spec.value}
                                </div>
                                <div style={{
                                    fontFamily: "'Rajdhani', sans-serif",
                                    fontSize: '0.65rem',
                                    color: 'rgba(255, 255, 255, 0.4)',
                                    letterSpacing: '0.15em',
                                    marginTop: '0.25rem'
                                }}>
                                    {spec.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* ENGINE PHASE (66% - 100%) */}
            <motion.div
                style={{ opacity: engineOpacity }}
                className="absolute inset-0 flex items-center"
            >
                <div className="px-12 w-full">
                    <div className="grid grid-cols-2 gap-12 items-center">
                        {/* Left - Title */}
                        <div>
                            <div style={{
                                fontFamily: "'Orbitron', sans-serif",
                                fontSize: '0.7rem',
                                letterSpacing: '0.4em',
                                color: 'rgba(255, 215, 0, 0.6)',
                                marginBottom: '1rem'
                            }}>
                                02 — POWERTRAIN
                            </div>
                            <div style={{
                                fontFamily: "'Orbitron', sans-serif",
                                fontSize: 'clamp(2rem, 4vw, 3rem)',
                                fontWeight: 600,
                                color: '#FFFFFF',
                                lineHeight: 1.2
                            }}>
                                HYBRID V8
                            </div>
                            <div style={{
                                fontFamily: "'Rajdhani', sans-serif",
                                fontSize: '1rem',
                                color: 'rgba(255, 255, 255, 0.6)',
                                lineHeight: 1.8,
                                marginTop: '1.5rem',
                                maxWidth: '400px'
                            }}>
                                The first production plug-in hybrid from Maranello.
                                Twin-turbo V8 combined with three electric motors
                                delivering unprecedented performance.
                            </div>
                        </div>

                        {/* Right - Specs Grid */}
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(2, 1fr)',
                            gap: '1.5rem',
                            maxWidth: '350px',
                            marginLeft: 'auto'
                        }}>
                            {[
                                { value: '1000', unit: 'CV', label: 'COMBINED POWER' },
                                { value: '2.5', unit: 'SEC', label: '0-100 KM/H' },
                                { value: '340', unit: 'KM/H', label: 'TOP SPEED' },
                                { value: '25', unit: 'KM', label: 'ELECTRIC RANGE' }
                            ].map((spec, i) => (
                                <div key={i} style={{
                                    padding: '1rem',
                                    background: 'rgba(255, 215, 0, 0.05)',
                                    border: '1px solid rgba(255, 215, 0, 0.2)',
                                    textAlign: 'center'
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '0.25rem' }}>
                                        <span style={{
                                            fontFamily: "'Orbitron', sans-serif",
                                            fontSize: '1.8rem',
                                            color: '#FFD700',
                                            fontWeight: 600
                                        }}>
                                            {spec.value}
                                        </span>
                                        <span style={{
                                            fontFamily: "'Rajdhani', sans-serif",
                                            fontSize: '0.7rem',
                                            color: 'rgba(255, 255, 255, 0.5)'
                                        }}>
                                            {spec.unit}
                                        </span>
                                    </div>
                                    <div style={{
                                        fontFamily: "'Rajdhani', sans-serif",
                                        fontSize: '0.6rem',
                                        color: 'rgba(255, 255, 255, 0.4)',
                                        letterSpacing: '0.1em',
                                        marginTop: '0.5rem'
                                    }}>
                                        {spec.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Bottom Progress Bar */}
            <div className="absolute bottom-8 left-12 right-12">
                <div style={{
                    height: '1px',
                    background: 'rgba(255, 255, 255, 0.1)',
                    position: 'relative'
                }}>
                    <motion.div
                        style={{
                            width: progressWidth,
                            height: '100%',
                            background: 'linear-gradient(90deg, #FFD700, #D4AF37)',
                            boxShadow: '0 0 20px rgba(255, 215, 0, 0.5)'
                        }}
                    />
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                    style={{
                        marginTop: '1rem',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}
                >
                    <div style={{
                        fontFamily: "'Rajdhani', sans-serif",
                        fontSize: '0.65rem',
                        letterSpacing: '0.2em',
                        color: 'rgba(255, 255, 255, 0.3)'
                    }}>
                        SCROLL TO EXPLORE
                    </div>
                    <div style={{
                        fontFamily: "'Orbitron', sans-serif",
                        fontSize: '0.7rem',
                        color: 'rgba(255, 215, 0, 0.6)'
                    }}>
                        MARANELLO • ITALIA
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default FerrariExperience;

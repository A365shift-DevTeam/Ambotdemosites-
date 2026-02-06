import React, { useEffect, useRef, useState, useLayoutEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Lenis from 'lenis';
import PremiumNavbar from '../components/PremiumNavbar';
import FerrariExperience from '../components/cars/FerrariExperience';
import '../styles/jewelry-premium.css';

// Ferrari SF90 Stradale - 207 HD frames (1920x1080)
const FRAME_COUNT = 207;
const currentFrame = (index) =>
    `/cars/sequence/ezgif-frame-${index.toString().padStart(3, '0')}.webp`;

const Cars = () => {
    const containerRef = useRef(null);
    const canvasRef = useRef(null);
    const imagesRef = useRef([]);
    const [imagesLoaded, setImagesLoaded] = useState(0);

    // Framer Motion scroll progress
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Smooth scroll with Lenis
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            mouseMultiplier: 1,
            smoothTouch: false,
            touchMultiplier: 2,
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);

        return () => {
            lenis.destroy();
        };
    }, []);

    // Preload images
    useEffect(() => {
        if (imagesRef.current.length === FRAME_COUNT) {
            setImagesLoaded(FRAME_COUNT);
            return;
        }

        imagesRef.current = [];

        for (let i = 1; i <= FRAME_COUNT; i++) {
            const img = new Image();
            img.src = currentFrame(i);
            img.onload = () => {
                setImagesLoaded(count => count + 1);
            };
            img.onerror = () => {
                setImagesLoaded(count => count + 1);
            };
            imagesRef.current.push(img);
        }
    }, []);

    // Canvas rendering based on scroll
    useLayoutEffect(() => {
        if (!canvasRef.current || imagesLoaded < FRAME_COUNT) return;

        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');

        const renderFrame = (progress) => {
            const frameIndex = Math.min(
                FRAME_COUNT - 1,
                Math.max(0, Math.round(progress * (FRAME_COUNT - 1)))
            );
            const img = imagesRef.current[frameIndex];

            if (img && img.complete && img.naturalWidth > 0) {
                const dpr = window.devicePixelRatio || 1;
                const canvasWidth = canvas.width / dpr;
                const canvasHeight = canvas.height / dpr;

                // Use cover mode for maximum sharpness - fills the screen
                const hRatio = canvasWidth / img.width;
                const vRatio = canvasHeight / img.height;
                const ratio = Math.max(hRatio, vRatio); // Changed to Math.max for cover

                const centerX = (canvasWidth - img.width * ratio) / 2;
                const centerY = (canvasHeight - img.height * ratio) / 2;

                context.clearRect(0, 0, canvasWidth, canvasHeight);

                // Disable smoothing for crisp/sharp edges
                context.imageSmoothingEnabled = false;

                context.drawImage(
                    img,
                    0, 0, img.width, img.height,
                    centerX, centerY, img.width * ratio, img.height * ratio
                );
            }
        };

        const updateDimensions = () => {
            const dpr = window.devicePixelRatio || 1;
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            canvas.style.width = `${window.innerWidth}px`;
            canvas.style.height = `${window.innerHeight}px`;
            context.setTransform(dpr, 0, 0, dpr, 0, 0);
            renderFrame(scrollYProgress.get());
        };

        updateDimensions();
        window.addEventListener('resize', updateDimensions);

        // Subscribe to scroll progress changes
        const unsubscribe = scrollYProgress.on('change', renderFrame);

        return () => {
            window.removeEventListener('resize', updateDimensions);
            unsubscribe();
        };
    }, [imagesLoaded, scrollYProgress]);

    // Ferrari images for post-sequence content
    const images = {
        engine: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
        interior: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
        performance: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80',
    };

    return (
        <div className="text-white font-sans selection:bg-[#FFD700] selection:text-black"
            style={{ backgroundColor: '#0a0a0a' }}>

            {/* Premium Navbar with Ferrari branding */}
            <PremiumNavbar
                logo="FERRARI"
                links={['Overview', 'Design', 'Performance']}
                ctaText="Configure"
            />

            {/* Loading Overlay */}
            {imagesLoaded < 20 && (
                <div className="fixed inset-0 z-50 flex items-center justify-center text-white"
                    style={{ backgroundColor: '#0a0a0a' }}>
                    <div className="text-center">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            style={{
                                fontFamily: "'Orbitron', sans-serif",
                                fontSize: '1rem',
                                letterSpacing: '0.3em',
                                marginBottom: '2rem',
                                color: '#FFD700'
                            }}
                        >
                            INITIALIZING SF90 STRADALE
                        </motion.div>
                        <div className="w-64 h-px mx-auto overflow-hidden"
                            style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}>
                            <motion.div
                                className="h-full"
                                style={{
                                    width: `${(imagesLoaded / FRAME_COUNT) * 100}%`,
                                    background: 'linear-gradient(90deg, #FFD700, #D4AF37)'
                                }}
                            />
                        </div>
                        <div style={{
                            fontFamily: "'Rajdhani', sans-serif",
                            fontSize: '0.7rem',
                            color: 'rgba(255,255,255,0.4)',
                            marginTop: '1rem',
                            letterSpacing: '0.15em'
                        }}>
                            {Math.round((imagesLoaded / FRAME_COUNT) * 100)}% LOADED
                        </div>
                    </div>
                </div>
            )}

            {/* SCROLL SEQUENCE SECTION (600vh for smooth scrubbing) */}
            <section
                ref={containerRef}
                className="relative"
                style={{ height: '600vh' }}
            >
                {/* Sticky container for canvas + HUD */}
                <div className="sticky top-0 h-screen w-full overflow-hidden">
                    {/* Canvas Layer (z-0) - Sharpness enhanced via CSS filter */}
                    <canvas
                        ref={canvasRef}
                        className={`absolute inset-0 transition-opacity duration-1000 ${imagesLoaded > 10 ? 'opacity-100' : 'opacity-0'}`}
                        style={{
                            zIndex: 0,
                            filter: 'contrast(1.05) saturate(1.1)',
                            imageRendering: 'crisp-edges'
                        }}
                    />

                    {/* HUD Overlay Layer (z-10) */}
                    <FerrariExperience scrollYProgress={scrollYProgress} />
                </div>
            </section>

            {/* POST-SEQUENCE CONTENT */}
            <section style={{
                backgroundColor: '#050505',
                padding: '8rem 4rem',
                position: 'relative',
                zIndex: 20
            }}>
                <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                    <h2 style={{
                        fontFamily: "'Orbitron', sans-serif",
                        fontSize: '2rem',
                        color: '#FFD700',
                        textAlign: 'center',
                        marginBottom: '1rem',
                        letterSpacing: '0.2em',
                        fontWeight: 500
                    }}>
                        ENGINEERING EXCELLENCE
                    </h2>
                    <p style={{
                        fontFamily: "'Rajdhani', sans-serif",
                        fontSize: '1rem',
                        color: 'rgba(255,255,255,0.5)',
                        textAlign: 'center',
                        marginBottom: '4rem',
                        letterSpacing: '0.1em'
                    }}>
                        WHERE PASSION MEETS PRECISION
                    </p>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                        gap: '2rem'
                    }}>
                        {/* Hybrid Powertrain */}
                        <div style={{
                            background: 'rgba(255,215,0,0.02)',
                            border: '1px solid rgba(255,215,0,0.1)',
                            borderRadius: '4px',
                            overflow: 'hidden'
                        }}>
                            <div style={{
                                height: '250px',
                                backgroundImage: `url(${images.engine})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center'
                            }} />
                            <div style={{ padding: '2rem' }}>
                                <h3 style={{
                                    fontFamily: "'Orbitron', sans-serif",
                                    fontSize: '1.2rem',
                                    color: '#FFD700',
                                    marginBottom: '1rem',
                                    letterSpacing: '0.1em'
                                }}>
                                    PHEV POWERTRAIN
                                </h3>
                                <p style={{
                                    fontFamily: "'Rajdhani', sans-serif",
                                    fontSize: '1rem',
                                    color: 'rgba(255,255,255,0.6)',
                                    lineHeight: 1.8
                                }}>
                                    Twin-turbo V8 paired with three electric motors.
                                    1,000 CV combined power. The future of Maranello.
                                </p>
                            </div>
                        </div>

                        {/* Interior */}
                        <div style={{
                            background: 'rgba(255,215,0,0.02)',
                            border: '1px solid rgba(255,215,0,0.1)',
                            borderRadius: '4px',
                            overflow: 'hidden'
                        }}>
                            <div style={{
                                height: '250px',
                                backgroundImage: `url(${images.interior})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center'
                            }} />
                            <div style={{ padding: '2rem' }}>
                                <h3 style={{
                                    fontFamily: "'Orbitron', sans-serif",
                                    fontSize: '1.2rem',
                                    color: '#FFD700',
                                    marginBottom: '1rem',
                                    letterSpacing: '0.1em'
                                }}>
                                    DRIVER COCKPIT
                                </h3>
                                <p style={{
                                    fontFamily: "'Rajdhani', sans-serif",
                                    fontSize: '1rem',
                                    color: 'rgba(255,255,255,0.6)',
                                    lineHeight: 1.8
                                }}>
                                    Head-up display. Touch-sensitive steering wheel controls.
                                    Every element designed for the driver.
                                </p>
                            </div>
                        </div>

                        {/* Performance */}
                        <div style={{
                            background: 'rgba(255,215,0,0.02)',
                            border: '1px solid rgba(255,215,0,0.1)',
                            borderRadius: '4px',
                            overflow: 'hidden'
                        }}>
                            <div style={{
                                height: '250px',
                                backgroundImage: `url(${images.performance})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center'
                            }} />
                            <div style={{ padding: '2rem' }}>
                                <h3 style={{
                                    fontFamily: "'Orbitron', sans-serif",
                                    fontSize: '1.2rem',
                                    color: '#FFD700',
                                    marginBottom: '1rem',
                                    letterSpacing: '0.1em'
                                }}>
                                    TRACK HERITAGE
                                </h3>
                                <p style={{
                                    fontFamily: "'Rajdhani', sans-serif",
                                    fontSize: '1rem',
                                    color: 'rgba(255,255,255,0.6)',
                                    lineHeight: 1.8
                                }}>
                                    Born from F1 technology. Fiorano lap record.
                                    The fastest road car Ferrari has ever built.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Specifications Section */}
            <section style={{
                backgroundColor: '#0A0A0C',
                padding: '8rem 4rem',
                position: 'relative',
                zIndex: 20
            }}>
                <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                    <h2 style={{
                        fontFamily: "'Orbitron', sans-serif",
                        fontSize: '1.5rem',
                        color: '#FFD700',
                        marginBottom: '1rem',
                        letterSpacing: '0.2em'
                    }}>
                        PERFORMANCE DATA
                    </h2>
                    <p style={{
                        fontFamily: "'Rajdhani', sans-serif",
                        fontSize: '1rem',
                        color: 'rgba(255,255,255,0.4)',
                        marginBottom: '4rem'
                    }}>
                        NUMBERS THAT DEFINE EXCELLENCE
                    </p>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gap: '2rem'
                    }}>
                        {[
                            { value: '1000', unit: 'CV', label: 'Combined Power' },
                            { value: '2.5', unit: 'SEC', label: '0-100 km/h' },
                            { value: '340', unit: 'KM/H', label: 'Top Speed' },
                            { value: '25', unit: 'KM', label: 'Electric Range' }
                        ].map(spec => (
                            <div key={spec.label} style={{
                                textAlign: 'center',
                                padding: '2rem',
                                background: 'rgba(255,215,0,0.02)',
                                border: '1px solid rgba(255,215,0,0.15)',
                                borderRadius: '4px'
                            }}>
                                <div style={{
                                    fontFamily: "'Orbitron', sans-serif",
                                    fontSize: '2.5rem',
                                    color: '#FFD700',
                                    fontWeight: 600,
                                    lineHeight: 1
                                }}>
                                    {spec.value}
                                </div>
                                <div style={{
                                    fontFamily: "'Rajdhani', sans-serif",
                                    fontSize: '0.7rem',
                                    color: 'rgba(255,255,255,0.4)',
                                    letterSpacing: '0.1em',
                                    marginTop: '0.5rem'
                                }}>
                                    {spec.unit}
                                </div>
                                <div style={{
                                    fontFamily: "'Rajdhani', sans-serif",
                                    fontSize: '0.8rem',
                                    color: 'rgba(255,255,255,0.6)',
                                    marginTop: '1rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.1em'
                                }}>
                                    {spec.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA Section */}
            <section style={{
                backgroundColor: '#0A0A0C',
                padding: '10rem 4rem',
                position: 'relative',
                zIndex: 20,
                textAlign: 'center'
            }}>
                <h2 style={{
                    fontFamily: "'Orbitron', sans-serif",
                    fontSize: '2.5rem',
                    color: '#FFFFFF',
                    marginBottom: '1rem',
                    letterSpacing: '0.1em'
                }}>
                    CONFIGURE YOUR SF90
                </h2>
                <p style={{
                    fontFamily: "'Rajdhani', sans-serif",
                    fontSize: '1rem',
                    color: 'rgba(255,255,255,0.4)',
                    marginBottom: '3rem',
                    letterSpacing: '0.1em'
                }}>
                    BEGIN YOUR JOURNEY TO MARANELLO
                </p>
                <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <button style={{
                        padding: '1.2rem 3rem',
                        background: '#FFD700',
                        color: '#0a0a0a',
                        border: 'none',
                        fontFamily: "'Orbitron', sans-serif",
                        fontSize: '0.8rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em',
                        cursor: 'pointer',
                        transition: 'all 0.3s'
                    }}>
                        Build Yours
                    </button>
                    <button style={{
                        padding: '1.2rem 3rem',
                        background: 'transparent',
                        color: '#FFD700',
                        border: '1px solid rgba(255,215,0,0.4)',
                        fontFamily: "'Orbitron', sans-serif",
                        fontSize: '0.8rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em',
                        cursor: 'pointer',
                        transition: 'all 0.3s'
                    }}>
                        Request Test Drive
                    </button>
                </div>
            </section>

            {/* Footer */}
            <footer style={{
                backgroundColor: '#050505',
                padding: '3rem 4rem',
                borderTop: '1px solid rgba(255,215,0,0.1)',
                textAlign: 'center'
            }}>
                <p style={{
                    fontFamily: "'Rajdhani', sans-serif",
                    fontSize: '0.75rem',
                    color: 'rgba(255,255,255,0.3)',
                    letterSpacing: '0.2em'
                }}>
                    © {new Date().getFullYear()} FERRARI S.P.A. • MARANELLO, ITALIA
                </p>
            </footer>
        </div>
    );
}

export default Cars;

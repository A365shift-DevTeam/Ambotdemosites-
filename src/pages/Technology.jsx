import React, { useEffect, useRef } from 'react';
import { useScroll } from 'framer-motion';
import Lenis from 'lenis';
import PremiumNavbar from '../components/PremiumNavbar';
import ImageSequence from '../components/technology/ImageSequence';
import ScrollOverlay from '../components/technology/ScrollOverlay';
import '../styles/jewelry-premium.css';

const Technology = () => {
    const containerRef = useRef(null);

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

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Automation/Technology images
    const images = {
        automation: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80',
        data: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
        workflow: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80'
    };

    return (
        <div className="jewelry-page min-h-screen bg-black selection:bg-cyan-500/30 selection:text-white">
            <PremiumNavbar
                logo="AMBOT AI"
                links={['Overview', 'Technology', 'Solutions']}
                ctaText="Get Started"
            />

            {/* Scrollytelling Container */}
            <div ref={containerRef} className="relative h-[500vh] bg-black">
                <div className="sticky top-0 w-full h-screen overflow-hidden">
                    <ImageSequence scrollYProgress={scrollYProgress} />
                    <ScrollOverlay progress={scrollYProgress} />
                </div>
            </div>

            {/* POST-SEQUENCE CONTENT */}
            <section style={{
                backgroundColor: '#050505',
                padding: '8rem 4rem',
                position: 'relative',
                zIndex: 5
            }}>
                <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                    <h2 style={{
                        fontFamily: "'Cinzel', serif",
                        fontSize: '3rem',
                        color: 'rgba(255,255,255,0.9)',
                        textAlign: 'center',
                        marginBottom: '4rem',
                        fontWeight: 500
                    }}>
                        Intelligent Automation
                    </h2>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                        gap: '2rem'
                    }}>
                        {/* Feature 1 - AI Processing */}
                        <div style={{
                            background: 'rgba(255,255,255,0.02)',
                            border: '1px solid rgba(255,255,255,0.05)',
                            borderRadius: '4px',
                            overflow: 'hidden'
                        }}>
                            <div style={{
                                height: '250px',
                                backgroundImage: `url(${images.automation})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center'
                            }} />
                            <div style={{ padding: '2rem' }}>
                                <h3 style={{
                                    fontFamily: "'Cinzel', serif",
                                    fontSize: '1.5rem',
                                    color: '#22d3ee',
                                    marginBottom: '1rem'
                                }}>
                                    AI-Powered Processing
                                </h3>
                                <p style={{
                                    fontFamily: "'Manrope', sans-serif",
                                    fontSize: '1rem',
                                    color: 'rgba(255,255,255,0.6)',
                                    lineHeight: 1.8
                                }}>
                                    Our intelligent bots leverage machine learning to understand your data patterns,
                                    automate repetitive tasks, and deliver results with 99.9% accuracy.
                                </p>
                            </div>
                        </div>

                        {/* Feature 2 - Data Analytics */}
                        <div style={{
                            background: 'rgba(255,255,255,0.02)',
                            border: '1px solid rgba(255,255,255,0.05)',
                            borderRadius: '4px',
                            overflow: 'hidden'
                        }}>
                            <div style={{
                                height: '250px',
                                backgroundImage: `url(${images.data})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center'
                            }} />
                            <div style={{ padding: '2rem' }}>
                                <h3 style={{
                                    fontFamily: "'Cinzel', serif",
                                    fontSize: '1.5rem',
                                    color: '#22d3ee',
                                    marginBottom: '1rem'
                                }}>
                                    Smart Data Analytics
                                </h3>
                                <p style={{
                                    fontFamily: "'Manrope', sans-serif",
                                    fontSize: '1rem',
                                    color: 'rgba(255,255,255,0.6)',
                                    lineHeight: 1.8
                                }}>
                                    Transform raw spreadsheets into actionable insights. Our bots consolidate,
                                    analyze, and visualize data from multiple sources automatically.
                                </p>
                            </div>
                        </div>

                        {/* Feature 3 - Workflow Automation */}
                        <div style={{
                            background: 'rgba(255,255,255,0.02)',
                            border: '1px solid rgba(255,255,255,0.05)',
                            borderRadius: '4px',
                            overflow: 'hidden'
                        }}>
                            <div style={{
                                height: '250px',
                                backgroundImage: `url(${images.workflow})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center'
                            }} />
                            <div style={{ padding: '2rem' }}>
                                <h3 style={{
                                    fontFamily: "'Cinzel', serif",
                                    fontSize: '1.5rem',
                                    color: '#22d3ee',
                                    marginBottom: '1rem'
                                }}>
                                    Workflow Automation
                                </h3>
                                <p style={{
                                    fontFamily: "'Manrope', sans-serif",
                                    fontSize: '1rem',
                                    color: 'rgba(255,255,255,0.6)',
                                    lineHeight: 1.8
                                }}>
                                    Design complex multi-step processes with our visual workflow builder.
                                    Connect bots, set triggers, and let automation handle the rest.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Platform Capabilities Section */}
            <section style={{
                backgroundColor: '#0A0A0C',
                padding: '8rem 4rem',
                position: 'relative',
                zIndex: 5
            }}>
                <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                    <h2 style={{
                        fontFamily: "'Cinzel', serif",
                        fontSize: '2.5rem',
                        color: 'rgba(255,255,255,0.9)',
                        marginBottom: '2rem',
                        fontWeight: 400
                    }}>
                        Platform Capabilities
                    </h2>
                    <p style={{
                        fontFamily: "'Manrope', sans-serif",
                        fontSize: '1.2rem',
                        color: 'rgba(255,255,255,0.5)',
                        lineHeight: 1.8,
                        marginBottom: '4rem'
                    }}>
                        Enterprise-grade automation built for scale and security.
                        Every feature engineered for maximum efficiency.
                    </p>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gap: '2rem'
                    }}>
                        {[
                            { name: '7 Specialized Bots', desc: 'Automation Modules' },
                            { name: '85% Time Saved', desc: 'Per Task Average' },
                            { name: '99.99% Uptime', desc: 'Enterprise SLA' },
                            { name: 'AES-256', desc: 'Data Encryption' }
                        ].map(item => (
                            <div key={item.name} style={{
                                textAlign: 'center',
                                padding: '2rem',
                                background: 'rgba(255,255,255,0.02)',
                                border: '1px solid rgba(34, 211, 238, 0.2)',
                                borderRadius: '4px'
                            }}>
                                <div style={{
                                    fontFamily: "'Cinzel', serif",
                                    fontSize: '1.3rem',
                                    color: '#22d3ee',
                                    marginBottom: '0.5rem'
                                }}>
                                    {item.name}
                                </div>
                                <div style={{
                                    fontFamily: "'Manrope', sans-serif",
                                    fontSize: '0.8rem',
                                    color: 'rgba(255,255,255,0.5)',
                                    letterSpacing: '0.1em',
                                    textTransform: 'uppercase'
                                }}>
                                    {item.desc}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gallery Section */}
            <section style={{
                backgroundColor: '#050505',
                padding: '8rem 4rem',
                position: 'relative',
                zIndex: 5
            }}>
                <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                    <h2 style={{
                        fontFamily: "'Cinzel', serif",
                        fontSize: '2.5rem',
                        color: 'rgba(255,255,255,0.9)',
                        textAlign: 'center',
                        marginBottom: '4rem',
                        fontWeight: 400
                    }}>
                        Gallery
                    </h2>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gridTemplateRows: 'repeat(2, 250px)',
                        gap: '1rem'
                    }}>
                        <div style={{
                            gridColumn: 'span 2',
                            gridRow: 'span 2',
                            backgroundImage: 'url(https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            borderRadius: '4px'
                        }} />
                        <div style={{
                            backgroundImage: 'url(https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&q=80)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            borderRadius: '4px'
                        }} />
                        <div style={{
                            backgroundImage: 'url(https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&q=80)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            borderRadius: '4px'
                        }} />
                        <div style={{
                            backgroundImage: 'url(https://images.unsplash.com/photo-1488229297570-58520851e868?w=400&q=80)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            borderRadius: '4px'
                        }} />
                        <div style={{
                            backgroundImage: 'url(https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            borderRadius: '4px'
                        }} />
                    </div>
                </div>
            </section>

            {/* Final CTA Section */}
            <section style={{
                backgroundColor: '#0A0A0C',
                padding: '10rem 4rem',
                position: 'relative',
                zIndex: 5,
                textAlign: 'center',
                backgroundImage: 'linear-gradient(rgba(5,5,5,0.85), rgba(5,5,5,0.85)), url(https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80)',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}>
                <h2 style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: '3.5rem',
                    color: 'rgba(255,255,255,0.9)',
                    marginBottom: '1.5rem',
                    fontWeight: 500
                }}>
                    Transform Your Workflow
                </h2>
                <p style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontSize: '1.2rem',
                    color: 'rgba(255,255,255,0.5)',
                    marginBottom: '3rem'
                }}>
                    Start automating with Ambot AI today.
                </p>
                <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <button style={{
                        padding: '1.2rem 3rem',
                        background: '#22d3ee',
                        color: '#050505',
                        border: 'none',
                        fontFamily: "'Manrope', sans-serif",
                        fontSize: '0.9rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em',
                        cursor: 'pointer',
                        transition: 'all 0.3s'
                    }}>
                        Get Started
                    </button>
                    <button style={{
                        padding: '1.2rem 3rem',
                        background: 'transparent',
                        color: 'rgba(255,255,255,0.9)',
                        border: '1px solid rgba(34, 211, 238, 0.4)',
                        fontFamily: "'Manrope', sans-serif",
                        fontSize: '0.9rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em',
                        cursor: 'pointer',
                        transition: 'all 0.3s'
                    }}>
                        View Documentation
                    </button>
                </div>
            </section>

            {/* Footer */}
            <footer style={{
                backgroundColor: '#050505',
                padding: '3rem 4rem',
                borderTop: '1px solid rgba(255,255,255,0.05)',
                textAlign: 'center'
            }}>
                <p style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontSize: '0.8rem',
                    color: 'rgba(255,255,255,0.4)',
                    letterSpacing: '0.1em'
                }}>
                    &copy; {new Date().getFullYear()} AMBOT AI. Intelligent Automation.
                </p>
            </footer>
        </div>
    );
};

export default Technology;

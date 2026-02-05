import React, { useEffect } from 'react';
import Lenis from 'lenis';
import PremiumNavbar from '../components/PremiumNavbar';
import Overlay from '../components/cars/Overlay';
import Scene3D from '../components/cars/Scene3D';
import '../styles/jewelry-premium.css';

const Cars = () => {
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

    // Car images from Unsplash
    const images = {
        engine: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80',
        interior: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
        performance: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80',
        heritage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80'
    };

    return (
        <div className="min-h-screen text-white font-sans selection:bg-mustang-blue-heritage selection:text-white bg-black jewelry-page">
            <PremiumNavbar
                logo="1969 MUSTANG"
                links={['Overview', 'Engineering', 'Performance']}
                ctaText="Configure Now"
            />

            <Scene3D />
            <Overlay />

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
                        Engineering Excellence
                    </h2>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                        gap: '2rem'
                    }}>
                        {/* Engine */}
                        <div style={{
                            background: 'rgba(255,255,255,0.02)',
                            border: '1px solid rgba(255,255,255,0.05)',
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
                                    fontFamily: "'Cinzel', serif",
                                    fontSize: '1.5rem',
                                    color: '#D4AF37',
                                    marginBottom: '1rem'
                                }}>
                                    428 Cobra Jet V8
                                </h3>
                                <p style={{
                                    fontFamily: "'Manrope', sans-serif",
                                    fontSize: '1rem',
                                    color: 'rgba(255,255,255,0.6)',
                                    lineHeight: 1.8
                                }}>
                                    The heart of the beast. 335 horsepower of pure American muscle,
                                    paired with a Ram Air induction system for maximum performance.
                                </p>
                            </div>
                        </div>

                        {/* Interior */}
                        <div style={{
                            background: 'rgba(255,255,255,0.02)',
                            border: '1px solid rgba(255,255,255,0.05)',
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
                                    fontFamily: "'Cinzel', serif",
                                    fontSize: '1.5rem',
                                    color: '#D4AF37',
                                    marginBottom: '1rem'
                                }}>
                                    Driver-Focused Cockpit
                                </h3>
                                <p style={{
                                    fontFamily: "'Manrope', sans-serif",
                                    fontSize: '1rem',
                                    color: 'rgba(255,255,255,0.6)',
                                    lineHeight: 1.8
                                }}>
                                    Premium leather seats, wood-grain steering wheel, and
                                    classic instrumentation. Every control within reach.
                                </p>
                            </div>
                        </div>

                        {/* Performance */}
                        <div style={{
                            background: 'rgba(255,255,255,0.02)',
                            border: '1px solid rgba(255,255,255,0.05)',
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
                                    fontFamily: "'Cinzel', serif",
                                    fontSize: '1.5rem',
                                    color: '#D4AF37',
                                    marginBottom: '1rem'
                                }}>
                                    Racing Heritage
                                </h3>
                                <p style={{
                                    fontFamily: "'Manrope', sans-serif",
                                    fontSize: '1rem',
                                    color: 'rgba(255,255,255,0.6)',
                                    lineHeight: 1.8
                                }}>
                                    Born on the track, built for the street.
                                    Competition-tuned suspension and braking systems.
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
                        Performance Specifications
                    </h2>
                    <p style={{
                        fontFamily: "'Manrope', sans-serif",
                        fontSize: '1.2rem',
                        color: 'rgba(255,255,255,0.5)',
                        lineHeight: 1.8,
                        marginBottom: '4rem'
                    }}>
                        Raw power meets precision engineering. Every specification tuned for
                        the ultimate driving experience.
                    </p>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gap: '2rem'
                    }}>
                        {[
                            { value: '335', unit: 'HP', label: 'Horsepower' },
                            { value: '440', unit: 'LB-FT', label: 'Torque' },
                            { value: '5.5', unit: 'SEC', label: '0-60 MPH' },
                            { value: '428', unit: 'CI', label: 'Displacement' }
                        ].map(spec => (
                            <div key={spec.label} style={{
                                textAlign: 'center',
                                padding: '2rem',
                                background: 'rgba(255,255,255,0.02)',
                                border: '1px solid rgba(212, 175, 55, 0.2)',
                                borderRadius: '4px'
                            }}>
                                <div style={{
                                    fontFamily: "'Cinzel', serif",
                                    fontSize: '3rem',
                                    color: '#D4AF37',
                                    fontWeight: 600,
                                    lineHeight: 1
                                }}>
                                    {spec.value}
                                </div>
                                <div style={{
                                    fontFamily: "'Manrope', sans-serif",
                                    fontSize: '0.8rem',
                                    color: 'rgba(255,255,255,0.5)',
                                    letterSpacing: '0.1em',
                                    marginTop: '0.5rem'
                                }}>
                                    {spec.unit}
                                </div>
                                <div style={{
                                    fontFamily: "'Manrope', sans-serif",
                                    fontSize: '0.9rem',
                                    color: 'rgba(255,255,255,0.7)',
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
                            backgroundImage: 'url(https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            borderRadius: '4px'
                        }} />
                        <div style={{
                            backgroundImage: 'url(https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400&q=80)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            borderRadius: '4px'
                        }} />
                        <div style={{
                            backgroundImage: 'url(https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&q=80)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            borderRadius: '4px'
                        }} />
                        <div style={{
                            backgroundImage: 'url(https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?w=400&q=80)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            borderRadius: '4px'
                        }} />
                        <div style={{
                            backgroundImage: 'url(https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?w=400&q=80)',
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
                backgroundImage: 'linear-gradient(rgba(5,5,5,0.85), rgba(5,5,5,0.85)), url(https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=80)',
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
                    Own the Legend
                </h2>
                <p style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontSize: '1.2rem',
                    color: 'rgba(255,255,255,0.5)',
                    marginBottom: '3rem'
                }}>
                    Configure your 1969 Mustang today.
                </p>
                <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <button style={{
                        padding: '1.2rem 3rem',
                        background: '#D4AF37',
                        color: '#050505',
                        border: 'none',
                        fontFamily: "'Manrope', sans-serif",
                        fontSize: '0.9rem',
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
                        color: 'rgba(255,255,255,0.9)',
                        border: '1px solid rgba(212, 175, 55, 0.4)',
                        fontFamily: "'Manrope', sans-serif",
                        fontSize: '0.9rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em',
                        cursor: 'pointer',
                        transition: 'all 0.3s'
                    }}>
                        View Specifications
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
                    &copy; {new Date().getFullYear()} 1969 MUSTANG. A Legend Reborn.
                </p>
            </footer>
        </div>
    );
}

export default Cars;

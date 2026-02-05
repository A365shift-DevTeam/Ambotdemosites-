import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { motion } from 'framer-motion';
import PremiumNavbar from '../components/PremiumNavbar';
import FurnitureHero from '../components/furniture/FurnitureHero';
import FurnitureOverlay from '../components/furniture/FurnitureOverlay';
import '../styles/furniture.css';

const Furniture = () => {
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.5,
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

    // High-quality Unsplash images for luxury interiors
    const images = {
        livingRoom: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80',
        kitchen: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
        masterSuite: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80',
        marble: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
        wood: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&q=80',
        brass: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
        linen: 'https://images.unsplash.com/photo-1544457070-4cd773b4d71e?w=400&q=80'
    };

    return (
        <div className="furniture-page min-h-screen selection:bg-[#6B8E78] selection:text-white">
            <main className="relative">
                <PremiumNavbar
                    logo="THE RESIDENCE"
                    links={['Overview', 'Interiors', 'Amenities']}
                    ctaText="Book a Visit"
                />

                <FurnitureHero />
                <FurnitureOverlay />

                {/* POST-SEQUENCE CONTENT */}
                <section style={{
                    backgroundColor: '#050505',
                    padding: '8rem 4rem',
                    position: 'relative',
                    zIndex: 5
                }}>
                    {/* Features Grid */}
                    <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                        <h2 style={{
                            fontFamily: "'Cinzel', serif",
                            fontSize: '3rem',
                            color: 'rgba(255,255,255,0.9)',
                            textAlign: 'center',
                            marginBottom: '4rem',
                            fontWeight: 500
                        }}>
                            Curated Living Spaces
                        </h2>

                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                            gap: '2rem'
                        }}>
                            {/* Feature 1 - Living Room */}
                            <div style={{
                                background: 'rgba(255,255,255,0.02)',
                                border: '1px solid rgba(255,255,255,0.05)',
                                borderRadius: '4px',
                                overflow: 'hidden'
                            }}>
                                <div style={{
                                    height: '250px',
                                    backgroundImage: `url(${images.livingRoom})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center'
                                }} />
                                <div style={{ padding: '2rem' }}>
                                    <h3 style={{
                                        fontFamily: "'Cinzel', serif",
                                        fontSize: '1.5rem',
                                        color: '#6B8E78',
                                        marginBottom: '1rem'
                                    }}>
                                        Living Room
                                    </h3>
                                    <p style={{
                                        fontFamily: "'Manrope', sans-serif",
                                        fontSize: '1rem',
                                        color: 'rgba(255,255,255,0.6)',
                                        lineHeight: 1.8
                                    }}>
                                        Expansive floor-to-ceiling windows flood the space with natural light.
                                        Italian leather sofas and handcrafted oak tables create an atmosphere of refined comfort.
                                    </p>
                                </div>
                            </div>

                            {/* Feature 2 - Kitchen */}
                            <div style={{
                                background: 'rgba(255,255,255,0.02)',
                                border: '1px solid rgba(255,255,255,0.05)',
                                borderRadius: '4px',
                                overflow: 'hidden'
                            }}>
                                <div style={{
                                    height: '250px',
                                    backgroundImage: `url(${images.kitchen})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center'
                                }} />
                                <div style={{ padding: '2rem' }}>
                                    <h3 style={{
                                        fontFamily: "'Cinzel', serif",
                                        fontSize: '1.5rem',
                                        color: '#6B8E78',
                                        marginBottom: '1rem'
                                    }}>
                                        Kitchen & Dining
                                    </h3>
                                    <p style={{
                                        fontFamily: "'Manrope', sans-serif",
                                        fontSize: '1rem',
                                        color: 'rgba(255,255,255,0.6)',
                                        lineHeight: 1.8
                                    }}>
                                        Gaggenau appliances and custom Italian cabinetry. Marble countertops
                                        and integrated ambient lighting for a seamless culinary experience.
                                    </p>
                                </div>
                            </div>

                            {/* Feature 3 - Master Suite */}
                            <div style={{
                                background: 'rgba(255,255,255,0.02)',
                                border: '1px solid rgba(255,255,255,0.05)',
                                borderRadius: '4px',
                                overflow: 'hidden'
                            }}>
                                <div style={{
                                    height: '250px',
                                    backgroundImage: `url(${images.masterSuite})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center'
                                }} />
                                <div style={{ padding: '2rem' }}>
                                    <h3 style={{
                                        fontFamily: "'Cinzel', serif",
                                        fontSize: '1.5rem',
                                        color: '#6B8E78',
                                        marginBottom: '1rem'
                                    }}>
                                        Master Suite
                                    </h3>
                                    <p style={{
                                        fontFamily: "'Manrope', sans-serif",
                                        fontSize: '1rem',
                                        color: 'rgba(255,255,255,0.6)',
                                        lineHeight: 1.8
                                    }}>
                                        A private sanctuary with panoramic city views. Walk-in closets,
                                        spa-inspired bathrooms, and premium hardwood flooring throughout.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Materials Section */}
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
                            Premium Materials
                        </h2>
                        <p style={{
                            fontFamily: "'Manrope', sans-serif",
                            fontSize: '1.2rem',
                            color: 'rgba(255,255,255,0.5)',
                            lineHeight: 1.8,
                            marginBottom: '4rem'
                        }}>
                            Every surface tells a story. From Calacatta marble to quarter-sawn white oak,
                            each material is selected for its beauty, durability, and timeless appeal.
                        </p>

                        <div style={{
                            display: 'flex',
                            justifyContent: 'center',
                            gap: '4rem',
                            flexWrap: 'wrap'
                        }}>
                            {[
                                { name: 'Italian Marble', img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=200&q=80' },
                                { name: 'White Oak', img: 'https://images.unsplash.com/photo-1541123603104-512919d6a96c?w=200&q=80' },
                                { name: 'Brushed Brass', img: 'https://images.unsplash.com/photo-1567225591450-06036b3392a6?w=200&q=80' },
                                { name: 'Belgian Linen', img: 'https://images.unsplash.com/photo-1558882224-dda166733046?w=200&q=80' }
                            ].map(material => (
                                <div key={material.name} style={{
                                    textAlign: 'center'
                                }}>
                                    <div style={{
                                        width: '100px',
                                        height: '100px',
                                        borderRadius: '50%',
                                        backgroundImage: `url(${material.img})`,
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center',
                                        border: '2px solid rgba(107, 142, 120, 0.3)',
                                        margin: '0 auto 1rem',
                                        boxShadow: '0 8px 32px rgba(0,0,0,0.4)'
                                    }} />
                                    <span style={{
                                        fontFamily: "'Manrope', sans-serif",
                                        fontSize: '0.9rem',
                                        color: 'rgba(255,255,255,0.7)',
                                        letterSpacing: '0.1em',
                                        textTransform: 'uppercase'
                                    }}>
                                        {material.name}
                                    </span>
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
                                backgroundImage: 'url(https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80)',
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                borderRadius: '4px'
                            }} />
                            <div style={{
                                backgroundImage: 'url(https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=400&q=80)',
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                borderRadius: '4px'
                            }} />
                            <div style={{
                                backgroundImage: 'url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80)',
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                borderRadius: '4px'
                            }} />
                            <div style={{
                                backgroundImage: 'url(https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=400&q=80)',
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                borderRadius: '4px'
                            }} />
                            <div style={{
                                backgroundImage: 'url(https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=400&q=80)',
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
                    backgroundImage: 'linear-gradient(rgba(5,5,5,0.9), rgba(5,5,5,0.9)), url(https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80)',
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
                        Experience The Residence
                    </h2>
                    <p style={{
                        fontFamily: "'Manrope', sans-serif",
                        fontSize: '1.2rem',
                        color: 'rgba(255,255,255,0.5)',
                        marginBottom: '3rem'
                    }}>
                        Schedule your private tour today.
                    </p>
                    <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <button style={{
                            padding: '1.2rem 3rem',
                            background: '#fff',
                            color: '#050505',
                            border: 'none',
                            fontFamily: "'Manrope', sans-serif",
                            fontSize: '0.9rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.15em',
                            cursor: 'pointer',
                            transition: 'all 0.3s'
                        }}>
                            Book a Tour
                        </button>
                        <button style={{
                            padding: '1.2rem 3rem',
                            background: 'transparent',
                            color: 'rgba(255,255,255,0.9)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            fontFamily: "'Manrope', sans-serif",
                            fontSize: '0.9rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.15em',
                            cursor: 'pointer',
                            transition: 'all 0.3s'
                        }}>
                            View Floor Plans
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
                        &copy; {new Date().getFullYear()} THE RESIDENCE. All Rights Reserved.
                    </p>
                </footer>
            </main>
        </div>
    );
};

export default Furniture;

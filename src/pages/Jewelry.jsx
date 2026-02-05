import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import PremiumNavbar from '../components/PremiumNavbar';
import Loader from '../components/Loader';
import Hero from '../components/Hero';
import Craftsmanship from '../components/Craftsmanship';
import CallToAction from '../components/CallToAction';
import Materials from '../components/Materials';
import '../styles/jewelry-premium.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Jewelry = () => {
    const [loading, setLoading] = useState(true);
    const [images, setImages] = useState([]);

    const handleLoaded = (loadedImages) => {
        setImages(loadedImages);
        setLoading(false);
    };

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

        if (!loading) {
            ScrollTrigger.refresh();
            const timer = setTimeout(() => {
                ScrollTrigger.refresh();
            }, 1100);
            return () => {
                clearTimeout(timer);
                lenis.destroy();
            };
        }

        return () => lenis.destroy();
    }, [loading]);

    // Jewelry images from Unsplash
    const jewelryImages = {
        rings: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80',
        necklaces: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80',
        earrings: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80'
    };

    return (
        <>
            {loading && <Loader onLoaded={handleLoaded} />}
            <main className="jewelry-page" style={{
                opacity: loading ? 0 : 1,
                transition: 'opacity 1s ease-in-out',
                pointerEvents: loading ? 'none' : 'auto',
                backgroundColor: '#0a0a0a',
                fontFamily: "'Manrope', sans-serif",
                '--font-heading': "'Cinzel', serif"
            }}>
                <PremiumNavbar
                    logo="MAISON DE LUXE"
                    links={['Essence', 'Craftsmanship', 'Collection']}
                    ctaText="Shop Now"
                />
                <Hero preloadedImages={images} />

                {/* POST-SEQUENCE CONTENT - Collections */}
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
                            The Collection
                        </h2>

                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                            gap: '2rem'
                        }}>
                            {/* Rings */}
                            <div style={{
                                background: 'rgba(255,255,255,0.02)',
                                border: '1px solid rgba(255,255,255,0.05)',
                                borderRadius: '4px',
                                overflow: 'hidden'
                            }}>
                                <div style={{
                                    height: '300px',
                                    backgroundImage: `url(${jewelryImages.rings})`,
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
                                        Signature Rings
                                    </h3>
                                    <p style={{
                                        fontFamily: "'Manrope', sans-serif",
                                        fontSize: '1rem',
                                        color: 'rgba(255,255,255,0.6)',
                                        lineHeight: 1.8
                                    }}>
                                        Hand-forged bands featuring conflict-free diamonds and
                                        ethically sourced gemstones. Each piece is a testament to timeless elegance.
                                    </p>
                                </div>
                            </div>

                            {/* Necklaces */}
                            <div style={{
                                background: 'rgba(255,255,255,0.02)',
                                border: '1px solid rgba(255,255,255,0.05)',
                                borderRadius: '4px',
                                overflow: 'hidden'
                            }}>
                                <div style={{
                                    height: '300px',
                                    backgroundImage: `url(${jewelryImages.necklaces})`,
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
                                        Statement Necklaces
                                    </h3>
                                    <p style={{
                                        fontFamily: "'Manrope', sans-serif",
                                        fontSize: '1rem',
                                        color: 'rgba(255,255,255,0.6)',
                                        lineHeight: 1.8
                                    }}>
                                        Delicate chains and bold pendants crafted from 18K gold
                                        and platinum. Designed to be worn close to the heart.
                                    </p>
                                </div>
                            </div>

                            {/* Earrings */}
                            <div style={{
                                background: 'rgba(255,255,255,0.02)',
                                border: '1px solid rgba(255,255,255,0.05)',
                                borderRadius: '4px',
                                overflow: 'hidden'
                            }}>
                                <div style={{
                                    height: '300px',
                                    backgroundImage: `url(${jewelryImages.earrings})`,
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
                                        Artisan Earrings
                                    </h3>
                                    <p style={{
                                        fontFamily: "'Manrope', sans-serif",
                                        fontSize: '1rem',
                                        color: 'rgba(255,255,255,0.6)',
                                        lineHeight: 1.8
                                    }}>
                                        From subtle studs to dramatic drops. Each pair is
                                        meticulously crafted to frame the face with brilliance.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Precious Materials Section */}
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
                            Precious Materials
                        </h2>
                        <p style={{
                            fontFamily: "'Manrope', sans-serif",
                            fontSize: '1.2rem',
                            color: 'rgba(255,255,255,0.5)',
                            lineHeight: 1.8,
                            marginBottom: '4rem'
                        }}>
                            We source only the finest materials from ethical suppliers around the world.
                            Every gemstone tells a story of rarity and beauty.
                        </p>

                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(4, 1fr)',
                            gap: '2rem'
                        }}>
                            {[
                                { name: 'Diamonds', desc: 'VVS Clarity' },
                                { name: '18K Gold', desc: 'Swiss Refined' },
                                { name: 'Platinum', desc: '950 Pure' },
                                { name: 'Sapphires', desc: 'Kashmir Origin' }
                            ].map(material => (
                                <div key={material.name} style={{
                                    textAlign: 'center',
                                    padding: '2rem',
                                    background: 'rgba(255,255,255,0.02)',
                                    border: '1px solid rgba(212, 175, 55, 0.2)',
                                    borderRadius: '4px'
                                }}>
                                    <div style={{
                                        width: '60px',
                                        height: '60px',
                                        borderRadius: '50%',
                                        background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.3) 0%, rgba(212, 175, 55, 0.1) 100%)',
                                        border: '1px solid rgba(212, 175, 55, 0.4)',
                                        margin: '0 auto 1rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        <span style={{ color: '#D4AF37', fontSize: '1.5rem' }}>✦</span>
                                    </div>
                                    <div style={{
                                        fontFamily: "'Cinzel', serif",
                                        fontSize: '1.1rem',
                                        color: '#D4AF37',
                                        marginBottom: '0.5rem'
                                    }}>
                                        {material.name}
                                    </div>
                                    <div style={{
                                        fontFamily: "'Manrope', sans-serif",
                                        fontSize: '0.8rem',
                                        color: 'rgba(255,255,255,0.5)',
                                        letterSpacing: '0.1em',
                                        textTransform: 'uppercase'
                                    }}>
                                        {material.desc}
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
                                backgroundImage: 'url(https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80)',
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                borderRadius: '4px'
                            }} />
                            <div style={{
                                backgroundImage: 'url(https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=400&q=80)',
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                borderRadius: '4px'
                            }} />
                            <div style={{
                                backgroundImage: 'url(https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&q=80)',
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                borderRadius: '4px'
                            }} />
                            <div style={{
                                backgroundImage: 'url(https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=400&q=80)',
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                borderRadius: '4px'
                            }} />
                            <div style={{
                                backgroundImage: 'url(https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=400&q=80)',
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
                    backgroundImage: 'linear-gradient(rgba(5,5,5,0.85), rgba(5,5,5,0.85)), url(https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1200&q=80)',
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
                        Begin Your Legacy
                    </h2>
                    <p style={{
                        fontFamily: "'Manrope', sans-serif",
                        fontSize: '1.2rem',
                        color: 'rgba(255,255,255,0.5)',
                        marginBottom: '3rem'
                    }}>
                        Book a private consultation with our master jewelers.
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
                            Shop Collection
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
                            Book Consultation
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
                        &copy; {new Date().getFullYear()} MAISON DE LUXE. All Rights Reserved.
                    </p>
                </footer>
            </main>
        </>
    );
};

export default Jewelry;

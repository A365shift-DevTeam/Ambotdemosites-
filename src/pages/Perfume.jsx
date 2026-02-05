import React, { useEffect } from 'react';
import Lenis from 'lenis';
import Navbar from '../components/perfume/Navbar';
import Hero from '../components/perfume/Hero';
import Story from '../components/perfume/Story';
import '../styles/perfume.css';

const Perfume = () => {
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

    // Perfume images from Unsplash
    const perfumeImages = {
        topNotes: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=800&q=80',
        heartNotes: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80',
        baseNotes: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=80'
    };

    return (
        <div className="perfume-page">
            <div className="relative z-10">
                <Navbar />
            </div>
            <Hero />
            <Story />

            {/* POST-SEQUENCE CONTENT - Fragrance Notes */}
            <section style={{
                backgroundColor: '#050807',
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
                        The Olfactory Journey
                    </h2>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                        gap: '2rem'
                    }}>
                        {/* Top Notes */}
                        <div style={{
                            background: 'rgba(255,255,255,0.02)',
                            border: '1px solid rgba(255,255,255,0.05)',
                            borderRadius: '4px',
                            overflow: 'hidden'
                        }}>
                            <div style={{
                                height: '280px',
                                backgroundImage: `url(${perfumeImages.topNotes})`,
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
                                    Top Notes
                                </h3>
                                <p style={{
                                    fontFamily: "'Manrope', sans-serif",
                                    fontSize: '1rem',
                                    color: 'rgba(255,255,255,0.6)',
                                    lineHeight: 1.8
                                }}>
                                    Bergamot, Pink Pepper, and Yuzu. The first impression unfolds
                                    with sparkling citrus and a whisper of spice.
                                </p>
                            </div>
                        </div>

                        {/* Heart Notes */}
                        <div style={{
                            background: 'rgba(255,255,255,0.02)',
                            border: '1px solid rgba(255,255,255,0.05)',
                            borderRadius: '4px',
                            overflow: 'hidden'
                        }}>
                            <div style={{
                                height: '280px',
                                backgroundImage: `url(${perfumeImages.heartNotes})`,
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
                                    Heart Notes
                                </h3>
                                <p style={{
                                    fontFamily: "'Manrope', sans-serif",
                                    fontSize: '1rem',
                                    color: 'rgba(255,255,255,0.6)',
                                    lineHeight: 1.8
                                }}>
                                    Damascena Rose, Jasmine Sambac, and Iris Pallida.
                                    A floral heart that blooms with timeless elegance.
                                </p>
                            </div>
                        </div>

                        {/* Base Notes */}
                        <div style={{
                            background: 'rgba(255,255,255,0.02)',
                            border: '1px solid rgba(255,255,255,0.05)',
                            borderRadius: '4px',
                            overflow: 'hidden'
                        }}>
                            <div style={{
                                height: '280px',
                                backgroundImage: `url(${perfumeImages.baseNotes})`,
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
                                    Base Notes
                                </h3>
                                <p style={{
                                    fontFamily: "'Manrope', sans-serif",
                                    fontSize: '1rem',
                                    color: 'rgba(255,255,255,0.6)',
                                    lineHeight: 1.8
                                }}>
                                    Oud Wood, Ambergris, and Tahitian Vanilla.
                                    A lingering finish of warmth and sensuality.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Ingredients Section */}
            <section style={{
                backgroundColor: '#0A0C0B',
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
                        Rare Ingredients
                    </h2>
                    <p style={{
                        fontFamily: "'Manrope', sans-serif",
                        fontSize: '1.2rem',
                        color: 'rgba(255,255,255,0.5)',
                        lineHeight: 1.8,
                        marginBottom: '4rem'
                    }}>
                        Sourced from the world's most exclusive regions. Each ingredient is hand-selected
                        for its purity, potency, and aromatic complexity.
                    </p>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        gap: '2rem'
                    }}>
                        {[
                            { name: 'Oud Wood', origin: 'Assam, India' },
                            { name: 'Damascena Rose', origin: 'Grasse, France' },
                            { name: 'Ambergris', origin: 'New Zealand' },
                            { name: 'Orris Root', origin: 'Florence, Italy' }
                        ].map(ingredient => (
                            <div key={ingredient.name} style={{
                                textAlign: 'center',
                                padding: '2rem',
                                background: 'rgba(255,255,255,0.02)',
                                border: '1px solid rgba(107, 142, 120, 0.2)',
                                borderRadius: '4px'
                            }}>
                                <div style={{
                                    width: '60px',
                                    height: '60px',
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, rgba(107, 142, 120, 0.3) 0%, rgba(107, 142, 120, 0.1) 100%)',
                                    border: '1px solid rgba(107, 142, 120, 0.4)',
                                    margin: '0 auto 1rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <span style={{ color: '#6B8E78', fontSize: '1.2rem' }}>❋</span>
                                </div>
                                <div style={{
                                    fontFamily: "'Cinzel', serif",
                                    fontSize: '1.1rem',
                                    color: '#6B8E78',
                                    marginBottom: '0.5rem'
                                }}>
                                    {ingredient.name}
                                </div>
                                <div style={{
                                    fontFamily: "'Manrope', sans-serif",
                                    fontSize: '0.8rem',
                                    color: 'rgba(255,255,255,0.5)',
                                    letterSpacing: '0.1em',
                                    textTransform: 'uppercase'
                                }}>
                                    {ingredient.origin}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gallery Section */}
            <section style={{
                backgroundColor: '#050807',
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
                            backgroundImage: 'url(https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            borderRadius: '4px'
                        }} />
                        <div style={{
                            backgroundImage: 'url(https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=400&q=80)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            borderRadius: '4px'
                        }} />
                        <div style={{
                            backgroundImage: 'url(https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=400&q=80)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            borderRadius: '4px'
                        }} />
                        <div style={{
                            backgroundImage: 'url(https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=400&q=80)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            borderRadius: '4px'
                        }} />
                        <div style={{
                            backgroundImage: 'url(https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400&q=80)',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            borderRadius: '4px'
                        }} />
                    </div>
                </div>
            </section>

            {/* Final CTA Section */}
            <section style={{
                backgroundColor: '#0A0C0B',
                padding: '10rem 4rem',
                position: 'relative',
                zIndex: 5,
                textAlign: 'center',
                backgroundImage: 'linear-gradient(rgba(5,8,7,0.85), rgba(5,8,7,0.85)), url(https://images.unsplash.com/photo-1541643600914-78b084683601?w=1200&q=80)',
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
                    Discover Your Signature
                </h2>
                <p style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontSize: '1.2rem',
                    color: 'rgba(255,255,255,0.5)',
                    marginBottom: '3rem'
                }}>
                    Experience AURUM FLORA at our flagship boutiques.
                </p>
                <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <button style={{
                        padding: '1.2rem 3rem',
                        background: '#6B8E78',
                        color: '#050807',
                        border: 'none',
                        fontFamily: "'Manrope', sans-serif",
                        fontSize: '0.9rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em',
                        cursor: 'pointer',
                        transition: 'all 0.3s'
                    }}>
                        Shop Now
                    </button>
                    <button style={{
                        padding: '1.2rem 3rem',
                        background: 'transparent',
                        color: 'rgba(255,255,255,0.9)',
                        border: '1px solid rgba(107, 142, 120, 0.4)',
                        fontFamily: "'Manrope', sans-serif",
                        fontSize: '0.9rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em',
                        cursor: 'pointer',
                        transition: 'all 0.3s'
                    }}>
                        Find Boutique
                    </button>
                </div>
            </section>

            {/* Footer */}
            <footer style={{
                backgroundColor: '#050807',
                padding: '3rem 4rem',
                borderTop: '1px solid rgba(255,255,255,0.05)',
                textAlign: 'center'
            }}>
                <h2 style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: '1.5rem',
                    marginBottom: '1rem',
                    color: 'rgba(255,255,255,0.9)'
                }}>
                    AURUM FLORA
                </h2>
                <p style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontSize: '0.8rem',
                    color: 'rgba(255,255,255,0.4)',
                    letterSpacing: '0.1em'
                }}>
                    &copy; {new Date().getFullYear()} Luxury Fragrance House. All Rights Reserved.
                </p>
            </footer>
        </div>
    );
}

export default Perfume;

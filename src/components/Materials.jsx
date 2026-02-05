import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const materials = [
    {
        name: "18K Gold",
        image: "/images/gold_texture.jpg",
        description: "Pure. Radiant. Eternal. Our gold is sourced from the finest mines, ensuring a luster that never fades."
    },
    {
        name: "VVS Diamonds",
        image: "/images/diamond_macro.jpg",
        description: "Flawless clarity. Each stone is hand-selected and cut to maximize brilliance and fire."
    },
    {
        name: "Platinum",
        // Using gold texture as placeholder with filter for now if platinum generation failed, 
        // or just re-use gold but we can style it. 
        // Actually lets just stick to 2 items to ensure quality if we don't have a third.
        // Or render a "Ethical Sourcing" card text only.
        image: null,
        description: "Rare and enduring. Ideally suited for heirlooms that will be cherished for generations."
    }
];

const Materials = () => {
    const sectionRef = useRef(null);
    const titleRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        let ctx = gsap.context(() => {
            if (titleRef.current) {
                gsap.fromTo(titleRef.current,
                    { autoAlpha: 0, y: 50 },
                    {
                        autoAlpha: 1,
                        y: 0,
                        duration: 1,
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: "top 85%",
                            toggleActions: "play none none reverse"
                        }
                    }
                );
            }

            // Ensure we have valid cards
            const validCards = cardsRef.current.filter(el => el !== null);

            if (validCards.length > 0) {
                gsap.fromTo(validCards,
                    { autoAlpha: 0, y: 100 },
                    {
                        autoAlpha: 1,
                        y: 0,
                        duration: 1,
                        stagger: 0.2, // Use stagger property which is cleaner
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: "top 75%",
                            toggleActions: "play none none reverse"
                        }
                    }
                );
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} style={{
            minHeight: '100vh',
            padding: '4rem 2rem',
            backgroundColor: '#050505',
            color: 'white',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
        }}>
            <h2 ref={titleRef} style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                textAlign: 'center',
                marginBottom: '4rem',
                color: 'var(--accent-gold)'
            }}>
                Rare Materials
            </h2>

            <div className="container" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '2rem'
            }}>
                {materials.slice(0, 2).map((item, index) => (
                    <div
                        key={index}
                        ref={el => cardsRef.current[index] = el}
                        style={{
                            background: '#111',
                            padding: '1rem',
                            border: '1px solid #222',
                            transition: 'transform 0.3s ease',
                            cursor: 'pointer'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--accent-gold)'}
                        onMouseLeave={(e) => e.currentTarget.style.borderColor = '#222'}
                    >
                        <div style={{
                            height: '300px',
                            overflow: 'hidden',
                            marginBottom: '1.5rem'
                        }}>
                            <img src={item.image} alt={item.name} style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                transition: 'transform 0.5s ease'
                            }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1.0)'}
                            />
                        </div>
                        <h3 style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: '2rem',
                            marginBottom: '1rem',
                            color: 'white'
                        }}>{item.name}</h3>
                        <p style={{
                            fontFamily: 'var(--font-body)',
                            color: 'var(--text-muted)',
                            lineHeight: '1.6'
                        }}>{item.description}</p>
                    </div>
                ))}

                {/* Text only card for the 3rd item to balance transparency */}
                <div
                    ref={el => cardsRef.current[2] = el}
                    style={{
                        background: '#111',
                        padding: '3rem 2rem',
                        border: '1px solid #222',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        textAlign: 'center'
                    }}
                >
                    <h3 style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '2rem',
                        marginBottom: '1rem',
                        color: 'var(--accent-gold)'
                    }}>Ethical Sourcing</h3>
                    <p style={{
                        fontFamily: 'var(--font-body)',
                        color: 'var(--text-muted)',
                        lineHeight: '1.6'
                    }}>
                        We trace every gemstone to its origin. Our commitment to sustainability matches our dedication to beauty.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Materials;

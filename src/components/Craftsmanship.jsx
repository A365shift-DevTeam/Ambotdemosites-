import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Craftsmanship = () => {
    const sectionRef = useRef(null);
    const textRef = useRef(null);
    const lineRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            // Using fromTo ensures we always start from 0 opacity and animate to 1
            // immediateRender: false prevents GSAP from hiding it before the scrollTrigger is ready if needed
            // causing potential flash or stuck state if logic fights.
            gsap.fromTo(textRef.current,
                { autoAlpha: 0, y: 50 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 1.5,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 75%",
                        toggleActions: "play none none reverse"
                    }
                }
            );

            gsap.fromTo(lineRef.current,
                { scaleX: 0 },
                {
                    scaleX: 1,
                    duration: 1.5,
                    ease: "power3.inOut",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 75%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} style={{ padding: '10rem 2rem', backgroundColor: '#0a0a0a', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
                <h2 style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'clamp(2rem, 4vw, 3rem)',
                    marginBottom: '2rem',
                    color: 'var(--accent-gold)'
                }}>
                    Unrivaled Artistry
                </h2>

                <div ref={lineRef} style={{
                    width: '100px',
                    height: '2px',
                    background: 'var(--accent-gold)',
                    margin: '0 auto 3rem auto',
                    transformOrigin: 'center' // Ensure it scales from center
                }} />

                <div ref={textRef}>
                    <p style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: 'clamp(1.2rem, 2vw, 1.8rem)',
                        lineHeight: '1.6',
                        color: '#e0e0e0',
                        marginBottom: '2rem'
                    }}>
                        "True luxury is not just seen, it is felt. In the weight of the gold, the precision of the setting, and the soul poured into every detail."
                    </p>
                    <p style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '1rem',
                        lineHeight: '1.8',
                        color: 'var(--text-muted)'
                    }}>
                        Our artisans dedicate hundreds of hours to a single piece, blending centuries-old techniques with modern innovation. We believe that jewelry is more than an accessory; it is a legacy, crafted to endure the test of time.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Craftsmanship;

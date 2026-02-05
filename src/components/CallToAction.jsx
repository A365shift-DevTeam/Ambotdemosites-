import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const CallToAction = () => {
    const btnRef = useRef(null);

    return (
        <section style={{
            height: '60vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#050505',
            color: 'white'
        }}>
            <h2 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '3rem',
                marginBottom: '2rem'
            }}>
                Own the Moment
            </h2>
            <button
                ref={btnRef}
                style={{
                    padding: '1rem 3rem',
                    background: 'transparent',
                    border: '1px solid var(--accent-gold)',
                    color: 'var(--accent-gold)',
                    fontFamily: 'var(--font-body)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--accent-gold)';
                    e.currentTarget.style.color = 'var(--bg-dark)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = 'var(--accent-gold)';
                }}
            >
                Book a Private Viewing
            </button>
        </section>
    );
};

export default CallToAction;

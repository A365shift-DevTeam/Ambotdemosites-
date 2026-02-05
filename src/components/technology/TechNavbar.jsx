import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const TechNavbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: isScrolled ? '1.2rem 4rem' : '2rem 4rem',
                zIndex: 100,
                transition: 'all 0.4s ease',
                backgroundColor: isScrolled ? 'rgba(5, 8, 7, 0.6)' : 'transparent',
                backdropFilter: isScrolled ? 'blur(15px)' : 'none',
                borderBottom: isScrolled ? '1px solid rgba(255, 255, 255, 0.05)' : 'none',
                color: '#fff'
            }}
        >
            {/* Company Branding */}
            <div style={{
                fontFamily: "'Cinzel', serif",
                fontSize: '1.5rem',
                letterSpacing: '0.1em',
                fontWeight: 600,
                textTransform: 'uppercase'
            }}>
                AMBOT365
            </div>

            {/* Navigation Links - Matching Perfume Style */}
            <div style={{
                display: 'flex',
                gap: '3rem'
            }}>
                {['Overview', 'Architecture', 'Specs'].map((link) => (
                    <button
                        key={link}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: '#EAEAEA',
                            opacity: 0.7,
                            fontSize: '0.9rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.15em',
                            cursor: 'pointer',
                            fontFamily: "'Manrope', sans-serif",
                            transition: 'opacity 0.3s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                        onMouseLeave={(e) => e.currentTarget.style.opacity = '0.7'}
                    >
                        {link}
                    </button>
                ))}
            </div>

            {/* CTA */}
            <button
                style={{
                    background: 'transparent',
                    border: '1px solid #EAEAEA',
                    color: '#EAEAEA',
                    padding: '0.8rem 2rem',
                    fontFamily: "'Manrope', sans-serif",
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    fontSize: '0.8rem',
                    borderRadius: '0px', // Perfume button is square/sharp usually or default default radius
                    border: '1px solid #EAEAEA',
                    cursor: 'pointer',
                    transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#EAEAEA';
                    e.currentTarget.style.color = '#050807';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = '#EAEAEA';
                }}
            >
                Pre-Order
            </button>
        </motion.nav>
    );
};

export default TechNavbar;

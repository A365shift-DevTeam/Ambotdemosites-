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

    return (
        <div className="perfume-page">
            <div className="relative z-10">
                <Navbar />
            </div>
            <Hero />
            <Story />
            <footer style={{
                height: '40vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                borderTop: '1px solid rgba(255,255,255,0.05)'
            }}>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '1rem' }}>AURUM FLORA</h2>
                <p style={{ color: 'var(--text-secondary)' }}>© 2024 Luxury Fragrance House</p>
            </footer>
        </div>
    );
}

export default Perfume;

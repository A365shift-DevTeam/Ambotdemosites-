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
                <Craftsmanship />
                <Materials />
                <CallToAction />
                <footer style={{
                    padding: '2rem',
                    textAlign: 'center',
                    color: 'var(--text-muted)',
                    fontSize: '0.8rem',
                    borderTop: '1px solid #222'
                }}>
                    &copy; {new Date().getFullYear()} MAISON DE LUXE. All Rights Reserved.
                </footer>
            </main>
        </>
    );
};

export default Jewelry;

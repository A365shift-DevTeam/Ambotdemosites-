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

    return (
        <div className="min-h-screen text-white font-sans selection:bg-mustang-blue-heritage selection:text-white bg-black jewelry-page">
            <PremiumNavbar
                logo="1969 MUSTANG"
                links={['Overview', 'Engineering', 'Performance']}
                ctaText="Configure Now"
            />

            <Scene3D />
            <Overlay />
        </div>
    );
}

export default Cars;

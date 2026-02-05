import React, { useEffect } from 'react';
import Lenis from 'lenis';
import NavBar from '../components/cars/NavBar';
import Overlay from '../components/cars/Overlay';
import Scene3D from '../components/cars/Scene3D';
import '../styles/jewelry-premium.css'; // Reuse premium font styles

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
            {/* Added jewelry-page class to inherit premium fonts */}
            <div className="relative z-10">
                <NavBar />
            </div>

            <Scene3D />
            <Overlay />
        </div>
    );
}

export default Cars;

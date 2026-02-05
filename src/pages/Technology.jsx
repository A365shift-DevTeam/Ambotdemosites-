import React, { useEffect, useRef } from 'react';
import { useScroll } from 'framer-motion';
import Lenis from 'lenis';
import ImageSequence from '../components/technology/ImageSequence';
import ScrollOverlay from '../components/technology/ScrollOverlay';
import TechSpecs from '../components/technology/TechSpecs';
import TechNavbar from '../components/technology/TechNavbar';

const Technology = () => {
    const containerRef = useRef(null);

    // Smooth Scroll Integration (Like Perfume page)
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

    // Track scroll progress of the scrollytelling container specifically
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    return (
        <div className="bg-black min-h-screen">
            <TechNavbar />

            {/* 
              Scrollytelling Container
              Height determines the speed of the animation relative to scroll.
              500vh = 5 screens worth of scroll to play 240 frames.
            */}
            <div ref={containerRef} className="relative h-[500vh] bg-black">
                <div className="sticky top-0 w-full h-screen overflow-hidden">
                    <ImageSequence scrollYProgress={scrollYProgress} />
                    <ScrollOverlay progress={scrollYProgress} />
                </div>
            </div>

            {/* Content continues naturally after the sticky section */}
            <TechSpecs />
        </div>
    );
};

export default Technology;

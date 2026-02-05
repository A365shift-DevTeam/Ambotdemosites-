import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import AmbotNavbar from '../components/ambot/AmbotNavbar';
import HeroCanvas from '../components/ambot/HeroCanvas';
import TravelingBot from '../components/ambot/TravelingBot';
import PostSequenceContent from '../components/ambot/PostSequenceContent';
import FooterCTA from '../components/ambot/FooterCTA';

const Ambot = () => {
    const [sequenceComplete, setSequenceComplete] = useState(false);

    useEffect(() => {
        // Initialize smooth scrolling with Lenis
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
        <div
            className="relative min-h-screen text-white selection:bg-ambot-green/30 selection:text-white"
            style={{
                background: 'linear-gradient(180deg, #0B1220 0%, #050505 50%, #050505 100%)',
            }}
        >
            {/* Fixed Navigation */}
            <AmbotNavbar
                logo="AMBOT AI"
                links={['Overview', 'Technology', 'Features']}
                ctaText="GET AMBOT"
            />

            {/* Phase 1: Canvas Image Sequence with Text Overlays */}
            <HeroCanvas onSequenceComplete={setSequenceComplete} />

            {/* Phase 2: Traveling AMBOT - Fixed position, appears after canvas phase */}
            <TravelingBot sequenceComplete={sequenceComplete} />

            {/* Phase 3: Post-Sequence Content Sections */}
            <PostSequenceContent />

            {/* Phase 4: Final CTA with AMBOT Landing */}
            <FooterCTA />
        </div>
    );
};

export default Ambot;

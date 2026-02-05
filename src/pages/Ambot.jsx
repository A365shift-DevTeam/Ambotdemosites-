import React, { useEffect } from 'react';
// import Navbar from '../components/ambot/Navbar';
import PremiumNavbar from '../components/PremiumNavbar';
import ImageSequence from '../components/ambot/ImageSequence';
import BotShowcase from '../components/ambot/BotShowcase';
import Lenis from 'lenis';

const Ambot = () => {
    useEffect(() => {
        const lenis = new Lenis();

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
        <div className="relative min-h-screen bg-[#050505] selection:bg-[--sony-cyan] selection:text-black text-white selection:bg-opacity-30">
            <PremiumNavbar
                logo="AMBOT AI"
                links={['Overview', 'Modules', 'Technology']}
                ctaText="Get Started"
            />

            {/* The main scrollytelling component */}
            <div className="pt-20">
                <ImageSequence />
                <BotShowcase />
            </div>

            <footer className="relative z-10 py-24 px-6 border-t border-white/5 bg-[#050505] text-center">
                <h3 className="text-2xl font-bold text-white mb-4 font-[Cinzel]">Ambot AI</h3>
                <p className="text-white/30 text-sm max-w-md mx-auto font-sans">
                    Experience the next generation of automation.
                    <br />
                    Designed for efficiency.
                </p>
            </footer>
        </div>
    );
};

export default Ambot;

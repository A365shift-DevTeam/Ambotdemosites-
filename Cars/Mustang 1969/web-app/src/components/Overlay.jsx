import React, { useEffect } from 'react';
import { gsap, ScrollTrigger } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger);

const Section = ({ title, subtitle, desc, align = 'left', children }) => {
    return (
        <div className={`h-screen w-full flex flex-col justify-center px-12 md:px-24 pointer-events-none ${align === 'right' ? 'items-end text-right' : 'items-start text-left'}`}>
            <div className="max-w-xl pointer-events-auto section-content opacity-0 translate-y-10">
                <h2 className="text-mustang-blue-electric text-sm font-bold tracking-[0.2em] mb-4 uppercase">{subtitle}</h2>
                <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
                    {title}
                </h1>
                <p className="text-white/70 text-lg leading-relaxed mb-8 font-light max-w-md">
                    {desc}
                </p>
                {children}
            </div>
        </div>
    );
};

const Overlay = () => {

    useEffect(() => {
        const sections = document.querySelectorAll('.section-content');

        sections.forEach((section) => {
            gsap.to(section, {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: section,
                    start: "top 70%",
                    end: "bottom 20%",
                    toggleActions: "play reverse play reverse"
                }
            });
        });
    }, []);

    return (
        <div className="absolute top-0 left-0 w-full z-10">

            {/* 0-15% HERO */}
            <div className="h-screen w-full flex items-center px-12 md:px-24">
                <div className="max-w-2xl section-content" style={{ opacity: 1, transform: 'none' }}>
                    <h1 className="text-9xl font-display font-black tracking-tighter mb-4 scale-y-110">
                        1969
                    </h1>
                    <h2 className="text-4xl font-display font-medium text-white/80 mb-10 tracking-[0.2em] uppercase ml-1">
                        Ford Mustang
                    </h2>
                    <div className="h-[1px] w-32 bg-white/20 mb-10 ml-1"></div>
                    <p className="text-2xl text-white/50 max-w-lg font-light leading-relaxed ml-1">
                        The definitive American muscle car. <br />
                        Aggressive styling. Unapologetic power. <br />
                        <span className="text-white/80">A legend reborn in matte black.</span>
                    </p>
                </div>
            </div>

            {/* Spacer for timing - The scene is 500vh tall */}
            {/* 15-40% ENGINEERING */}
            <div className="h-[50vh]"></div> {/* Spacer */}
            <Section
                title="Unibody Precision"
                subtitle="Engineering"
                desc="Beneath the iconic fastback silhouette lies a rigid unibody chassis designed for the track. Reinforced suspension towers and a wider stance deliver handling that matches the horsepower."
            />

            {/* 40-65% PERFORMANCE */}
            <div className="h-[20vh]"></div>
            <Section
                align="right"
                title="Heart of the Beast"
                subtitle="Performance"
                desc="Powered by the legendary 428 Cobra Jet V8. 335 horsepower. 440 lb-ft of torque. Air gulping through the functional shaker hood scoop. This is analog performance at its peak."
            />

            {/* 65-85% CRAFT */}
            <div className="h-[20vh]"></div>
            <Section
                title="Driver-Centric Cockpit"
                subtitle="Interior"
                desc="A dual-cowl dashboard designed for immersion. Teak-wood accents, deep-dish sport steering wheel, and high-back bucket seats. Every dial and switch is positioned for the driver's command."
            />

            {/* 85-100% REASSEMBLY */}
            <div className="h-[20vh]"></div>
            <div className="h-screen w-full flex items-center justify-center text-center section-content">
                <div>
                    <h1 className="text-6xl font-display font-bold mb-4">The Legend Returns.</h1>
                    <p className="text-xl text-white/60 mb-8">Experience the 1969 Mustang.</p>
                    <div className="flex justify-center gap-4">
                        <button className="px-8 py-3 bg-white text-black font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors">
                            Build Yours
                        </button>
                        <button className="px-8 py-3 border border-white/20 text-white font-bold uppercase tracking-widest hover:bg-white/10 transition-colors">
                            View Specs
                        </button>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Overlay;

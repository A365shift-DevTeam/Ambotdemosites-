import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap/all';

const NavBar = () => {
    const navRef = useRef(null);

    useEffect(() => {
        gsap.fromTo(navRef.current,
            { autoAlpha: 0, y: -20 },
            { autoAlpha: 1, y: 0, duration: 1, delay: 0.5, ease: "power2.out" }
        );

        const onScroll = () => {
            if (!navRef.current) return;
            if (window.scrollY > 50) {
                gsap.to(navRef.current, { backgroundColor: "rgba(5, 5, 5, 0.8)", backdropFilter: "blur(20px)", duration: 0.3 });
            } else {
                gsap.to(navRef.current, { backgroundColor: "rgba(5, 5, 5, 0.0)", backdropFilter: "blur(0px)", duration: 0.3 });
            }
        };

        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <nav
            ref={navRef}
            // Match Perfume's padding (interpolated from CSS) and layout
            className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-12 py-6 border-b border-white/5 transition-colors duration-300"
            style={{ fontFamily: "'Cinzel', serif" }}
        >
            {/* Logo */}
            <div className="text-2xl font-medium tracking-[0.1em] text-[#EAEAEA]">
                1969 MUSTANG
            </div>

            {/* Nav Links - Center/Right match */}
            <div className="hidden md:flex gap-12">
                {['Overview', 'Engineering', 'Performance', 'Interior', 'Specs'].map((link) => (
                    <a
                        key={link}
                        href={`#${link.toLowerCase()}`}
                        className="text-sm text-[#8A9A90] hover:text-[#D4AF37] transition-colors uppercase tracking-[0.15em] font-medium"
                        style={{ fontFamily: "'Manrope', sans-serif" }}
                    >
                        {link}
                    </a>
                ))}
            </div>

            {/* CTA Button - exact perfume style */}
            <button className="px-8 py-3 bg-white/5 border border-[#6B8E78] text-[#EAEAEA] text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#6B8E78] hover:text-[#050807] transition-all duration-300 backdrop-blur-sm"
                style={{ fontFamily: "'Cinzel', serif" }}>
                Configure Now
            </button>
        </nav>
    );
};

export default NavBar;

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
            className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center transition-colors border-b border-white/5"
        >
            <div className="text-white font-bold text-xl tracking-tighter">
                1969 MUSTANG
            </div>

            <div className="hidden md:flex gap-8">
                {['Overview', 'Engineering', 'Performance', 'Interior', 'Specs'].map((link) => (
                    <a key={link} href={`#${link.toLowerCase()}`} className="text-sm font-medium text-white/70 hover:text-white transition-colors uppercase tracking-widest">
                        {link}
                    </a>
                ))}
            </div>

            <button className="px-6 py-2 bg-gradient-to-r from-mustang-blue-heritage to-mustang-blue-electric text-white text-sm font-bold tracking-widest uppercase rounded-sm hover:opacity-90 transition-opacity">
                Configure Now
            </button>
        </nav>
    );
};

export default NavBar;

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 240;

const Hero = ({ preloadedImages }) => {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);
    const [images, setImages] = useState(preloadedImages || []);

    useEffect(() => {
        // If preloadedImages are passed, use them.
        if (preloadedImages && preloadedImages.length > 0) {
            setImages(preloadedImages);
            return;
        }

        // Fallback if no preloaded images
        const loadImages = () => {
            const imgs = [];
            for (let i = 1; i <= TOTAL_FRAMES; i++) {
                const img = new Image();
                const frameIndex = i.toString().padStart(3, '0');
                img.src = `/frames/ezgif-frame-${frameIndex}.webp`;
                img.onerror = () => console.error(`Error loading frame ${i}`);
                imgs.push(img);
            }
            setImages(imgs);
        }
        loadImages();
    }, [preloadedImages]);


    useEffect(() => {
        if (!images || images.length === 0) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const context = canvas.getContext('2d');
        const container = containerRef.current;

        // Debug: Fill with dark color to ensure canvas is visible even if images fail
        context.fillStyle = '#111';
        context.fillRect(0, 0, canvas.width, canvas.height);

        const scrollProgress = { current: 0 };

        // Initial render - Defined BEFORE usage
        const renderFrame = (index) => {
            const frameIndex = Math.min(
                TOTAL_FRAMES - 1,
                Math.max(0, Math.floor(index))
            );

            const img = images[frameIndex];
            if (!img) {
                console.warn(`Frame ${frameIndex} not found`);
                return;
            }

            // If image is not loaded yet (should be if preloaded), handle it
            if (!img.complete || img.naturalWidth === 0) {
                return;
            }

            // Draw image "cover" style
            const hRatio = canvas.width / img.width;
            const vRatio = canvas.height / img.height;
            const ratio = Math.max(hRatio, vRatio);

            const centerShift_x = (canvas.width - img.width * ratio) / 2;
            const centerShift_y = (canvas.height - img.height * ratio) / 2;

            context.clearRect(0, 0, canvas.width, canvas.height);
            context.drawImage(
                img,
                0,
                0,
                img.width,
                img.height,
                centerShift_x,
                centerShift_y,
                img.width * ratio,
                img.height * ratio
            );
        };

        // Set canvas dimensions
        const updateCanvasSize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            // Redraw current frame
            renderFrame(scrollProgress.current);
        };

        window.addEventListener('resize', updateCanvasSize);
        updateCanvasSize(); // Now safe to call

        // GSAP ScrollTrigger
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: container,
                start: "top top",
                end: "+=400%", // Scroll distance (4x viewport height)
                scrub: 1, // Smooth scrubbing
                pin: true,
                onUpdate: (self) => {
                    const frameIndex = self.progress * (TOTAL_FRAMES - 1);
                    renderFrame(frameIndex);
                    scrollProgress.current = frameIndex;
                }
            }
        });

        // Initial draw force
        if (images.length > 0) {
            if (images[0].complete) {
                renderFrame(0);
            } else {
                images[0].onload = () => renderFrame(0);
            }
        }

        return () => {
            window.removeEventListener('resize', updateCanvasSize);
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, [images]);

    return (
        <section ref={containerRef} className="hero-section" style={{ height: '100vh', width: '100%', position: 'relative', overflow: 'hidden', backgroundColor: 'black' }}>
            <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />

            {/* Overlay Text */}
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center',
                zIndex: 10,
                pointerEvents: 'none',
                // mixBlendMode: 'difference'
            }}>
                <h1 style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'clamp(3rem, 6vw, 6rem)',
                    color: 'white',
                    marginBottom: '1rem',
                    opacity: 0.9
                }}>
                    TIMELESS
                </h1>
                <p style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '1rem',
                    letterSpacing: '0.2em',
                    color: 'rgba(255,255,255,0.8)',
                    textTransform: 'uppercase'
                }}>
                    Scroll to Explore
                </p>
            </div>
        </section>
    );
};

export default Hero;

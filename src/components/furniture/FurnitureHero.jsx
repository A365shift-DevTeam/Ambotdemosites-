import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 240;

const FurnitureHero = () => {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);
    const [images, setImages] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // Preload Images
    useEffect(() => {
        const loadImages = async () => {
            const imgs = [];
            const promises = [];

            for (let i = 1; i <= TOTAL_FRAMES; i++) {
                const img = new Image();
                const frameIndex = i.toString().padStart(3, '0');
                img.src = `/furniture/frames/ezgif-frame-${frameIndex}.webp`;

                const promise = new Promise((resolve) => {
                    img.onload = () => resolve(img);
                    img.onerror = () => {
                        console.error(`Failed to load frame ${i}`);
                        resolve(null); // Resolve even if failed to continue
                    };
                });

                imgs.push(img);
                promises.push(promise);
            }

            await Promise.all(promises);
            setImages(imgs);
            setIsLoading(false);
        };

        loadImages();
    }, []);

    // Canvas & Animation Logic
    useEffect(() => {
        if (isLoading || images.length === 0) return;

        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');
        const container = containerRef.current;

        // Render Frame Function with "Cover" fit
        const renderFrame = (index) => {
            const frameIndex = Math.min(
                TOTAL_FRAMES - 1,
                Math.max(0, Math.floor(index))
            );

            const img = images[frameIndex];
            if (!img || !img.complete) return;

            // Calculate "cover" dimensions
            const hRatio = canvas.width / img.width;
            const vRatio = canvas.height / img.height;
            const ratio = Math.max(hRatio, vRatio);

            const centerShift_x = (canvas.width - img.width * ratio) / 2;
            const centerShift_y = (canvas.height - img.height * ratio) / 2;

            context.clearRect(0, 0, canvas.width, canvas.height);
            context.drawImage(
                img,
                0, 0, img.width, img.height,
                centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
            );
        };

        // Resize Handling
        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            // Re-render current frame (captured by closure, might be slightly off but fixes on scroll)
            // Ideally we track current progress in a ref if needed perfectly on resize
        };

        window.addEventListener('resize', handleResize);
        handleResize();

        // GSAP ScrollTrigger
        // We want the sequence to last for ~400vh
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: container,
                start: "top top",
                end: "+=400%", // 4 screen heights of scrolling
                scrub: 0.5, // Slight smoothing
                pin: true,
                onUpdate: (self) => {
                    const frameIndex = self.progress * (TOTAL_FRAMES - 1);
                    renderFrame(frameIndex);
                }
            }
        });

        // Initial render
        renderFrame(0);

        return () => {
            window.removeEventListener('resize', handleResize);
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, [isLoading, images]);

    if (isLoading) {
        return (
            <div className="h-screen w-full bg-[#050505] flex items-center justify-center text-white">
                <div className="text-center">
                    <div className="text-2xl font-light tracking-widest mb-4">LOADING RESIDENCE</div>
                    <div className="h-[1px] w-32 bg-white/20 mx-auto overflow-hidden">
                        <div className="h-full bg-white/80 animate-progress" style={{ width: '50%' }}></div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div ref={containerRef} className="relative w-full h-screen bg-[#050505] overflow-hidden">
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Dark Overlay for text readability if needed, though specific sections handle this */}
            <div className="absolute inset-0 bg-black/10 pointer-events-none" />
        </div>
    );
};

export default FurnitureHero;

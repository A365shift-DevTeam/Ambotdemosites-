import React, { useEffect, useRef, useState, useLayoutEffect } from 'react';
import { gsap, ScrollTrigger } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger);

const frameCount = 240;
const currentFrame = (index) =>
    `/images/sequence/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`;

const Scene3D = () => {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);
    const [imagesLoaded, setImagesLoaded] = useState(0);
    const imagesRef = useRef([]);

    // Preload images
    useEffect(() => {
        // Check if likely already loaded (hot reload)
        if (imagesRef.current.length === frameCount) {
            setImagesLoaded(frameCount);
            return;
        }

        imagesRef.current = []; // Reset on mount
        let loadedCount = 0;

        // Create image objects
        for (let i = 1; i <= frameCount; i++) {
            const img = new Image();
            img.src = currentFrame(i); // Start preload
            img.onload = () => {
                loadedCount++;
                setImagesLoaded(count => count + 1);
            };
            img.onerror = () => {
                console.error(`Failed to load frame ${i}`);
                // Still increment to avoid sticking
                loadedCount++;
                setImagesLoaded(count => count + 1);
            }
            imagesRef.current.push(img);
        }
    }, []);

    useLayoutEffect(() => {
        if (!canvasRef.current || imagesLoaded < frameCount) return;

        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');
        const scrollObj = { frame: 0 };

        const renderFrame = (index) => {
            const frameIndex = Math.min(frameCount - 1, Math.max(0, Math.round(index)));
            const img = imagesRef.current[frameIndex];

            if (img && img.complete && img.naturalWidth > 0) {
                const canvasWidth = canvas.width / (window.devicePixelRatio || 1);
                const canvasHeight = canvas.height / (window.devicePixelRatio || 1);

                const hRatio = canvasWidth / img.width;
                const vRatio = canvasHeight / img.height;
                // [FIX] Use Math.min to contain the image so no cropping occurs
                const ratio = Math.min(hRatio, vRatio);

                const centerShift_x = (canvasWidth - img.width * ratio) / 2;
                // [FIX] Add significant top padding (15% of screen height) to ensure image sits below navbar
                const navbarOffset = canvasHeight * 0.15;
                const centerShift_y = navbarOffset + ((canvasHeight - navbarOffset) - img.height * ratio) / 2;

                context.clearRect(0, 0, canvasWidth, canvasHeight);
                context.imageSmoothingEnabled = true;
                context.imageSmoothingQuality = 'high';

                context.drawImage(
                    img,
                    0, 0, img.width, img.height,
                    centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
                );
            }
        };

        // Set initial canvas size
        const updateDimensions = () => {
            const dpr = window.devicePixelRatio || 1;
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            canvas.style.width = `${window.innerWidth}px`;
            canvas.style.height = `${window.innerHeight}px`;
            context.scale(dpr, dpr);

            // Re-render current "frame"
            renderFrame(scrollObj.frame);
        };

        updateDimensions();
        window.addEventListener('resize', updateDimensions);

        // Kill old triggers to be safe
        ScrollTrigger.getAll().forEach(t => t.kill());

        const trigger = ScrollTrigger.create({
            trigger: containerRef.current,
            start: "top top",
            end: "bottom bottom",
            pin: canvasRef.current,
            scrub: 0.5,
        });

        const anim = gsap.to(scrollObj, {
            frame: frameCount - 1,
            snap: "frame",
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "bottom bottom",
                scrub: 0,
            },
            onUpdate: () => {
                renderFrame(scrollObj.frame);
            }
        });

        return () => {
            window.removeEventListener('resize', updateDimensions);
            if (trigger) trigger.kill();
            if (anim) anim.kill();
        };
    }, [imagesLoaded]);

    return (
        <>
            {/* Loading Overlay */}
            {imagesLoaded < 20 && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-mustang-bg text-white">
                    <div className="text-center">
                        <div className="text-2xl font-bold tracking-widest mb-4">INITIALIZING SYSTEM</div>
                        <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-mustang-blue-electric transition-all duration-300"
                                style={{ width: `${(imagesLoaded / frameCount) * 100}%` }}
                            />
                        </div>
                        <div className="mt-2 text-xs font-mono text-gray-500">
                            {Math.round((imagesLoaded / frameCount) * 100)}% LOADED
                        </div>
                    </div>
                </div>
            )}

            {/* Main Canvas Container */}
            <div ref={containerRef} className="relative w-full" style={{ height: '500vh', background: 'transparent' }}>
                <canvas
                    ref={canvasRef}
                    className={`fixed top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 ${imagesLoaded > 10 ? 'opacity-100' : 'opacity-0'}`}
                    style={{ zIndex: 0 }}
                />
            </div>
        </>
    );
};

export default Scene3D;

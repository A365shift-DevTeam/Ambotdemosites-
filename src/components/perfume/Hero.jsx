import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import './Hero.css';

const frameCount = 240;
const images = [];

// Preload images function
const preloadImages = () => {
    for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        const formattedIndex = i.toString().padStart(3, '0');
        img.src = `/perfume/images-seq/ezgif-frame-${formattedIndex}.webp`;
        images.push(img);
    }
};

const Hero = () => {
    const containerRef = useRef(null);
    const canvasRef = useRef(null);
    const [imagesLoaded, setImagesLoaded] = useState(false);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const smoothProgress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

    // Text Animations
    const textOpacity = useTransform(smoothProgress, [0, 0.1], [1, 0]);
    const text2Opacity = useTransform(smoothProgress, [0.2, 0.3, 0.5, 0.6], [0, 1, 1, 0]);
    const text3Opacity = useTransform(smoothProgress, [0.7, 0.8], [0, 1]);
    const textY = useTransform(smoothProgress, [0, 0.1], [0, -50]);

    useEffect(() => {
        preloadImages();
        // Simple check to start rendering, in a real app better loading tracking is needed
        const timeout = setTimeout(() => {
            setImagesLoaded(true);
        }, 500);
        return () => clearTimeout(timeout);
    }, []);

    const renderFrame = (index) => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const context = canvas.getContext('2d');
        const img = images[index];

        if (!img || !img.complete) return;

        // "Object-fit: cover" logic for Canvas
        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (imgRatio > canvasRatio) {
            drawHeight = canvas.height;
            drawWidth = img.width * (canvas.height / img.height);
            offsetX = (canvas.width - drawWidth) / 2;
            offsetY = 0;
        } else {
            drawWidth = canvas.width;
            drawHeight = img.height * (canvas.width / img.width);
            offsetX = 0;
            offsetY = (canvas.height - drawHeight) / 2;
        }

        context.clearRect(0, 0, canvas.width, canvas.height);

        // Apply visual enhancements (contrast/saturation) to simulate "4k HDR" look
        context.filter = 'contrast(1.05) saturate(1.05)';

        // Enable high quality image smoothing
        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = 'high';

        context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const resizeCanvas = () => {
            // High-DPI / 4K Scaling Support
            const dpr = window.devicePixelRatio || 1;

            // Set actual render size to match physical pixels (4k ready)
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;

            // Ensure CSS size remains responsive
            canvas.style.width = `${window.innerWidth}px`;
            canvas.style.height = `${window.innerHeight}px`;

            // Scale context back down so logical drawing operations remain standard
            // context.scale(dpr, dpr); // Not needed for drawImage with custom sizing optimization below

            // Re-render
            const currentScroll = scrollYProgress.get();
            const frameIndex = Math.min(
                frameCount - 1,
                Math.floor(currentScroll * (frameCount - 1))
            );
            renderFrame(frameIndex);
        };

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        // Subscribe to scroll changes to update canvas
        const unsubscribe = smoothProgress.on("change", (latest) => {
            const frameIndex = Math.min(
                frameCount - 1,
                Math.floor(latest * (frameCount - 1))
            );
            requestAnimationFrame(() => renderFrame(frameIndex));
        });

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            unsubscribe();
        };
    }, [imagesLoaded]); // Re-bind when images start loading

    return (
        <div ref={containerRef} className="hero-container">
            <div className="sticky-wrapper">
                <canvas ref={canvasRef} className="hero-canvas" />

                <div className="atmosphere" style={{ pointerEvents: 'none' }} />

                <div className="text-overlay">
                    <motion.div style={{ opacity: textOpacity, y: textY }} className="hero-text-block">
                        <h1>AURUM FLORA</h1>
                        <p>The Essence of Nature's Soul</p>
                    </motion.div>

                    <motion.div style={{ opacity: text2Opacity }} className="hero-text-block center">
                        <h2>Deconstructed Perfection</h2>
                        <p>A Symphony of 240 Moments.</p>
                    </motion.div>

                    <motion.div style={{ opacity: text3Opacity }} className="hero-text-block bottom">
                        <h2>Reborn in Glass</h2>
                        <button className="discover-btn">Discover the Scent</button>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Hero;

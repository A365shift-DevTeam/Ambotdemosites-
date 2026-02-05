import React, { useEffect, useRef, useState } from 'react';
import { useMotionValueEvent } from 'framer-motion';


const TOTAL_FRAMES = 240;
const FILE_PREFIX = 'ezgif-frame-';
const FILE_EXT = 'jpg';
const PAD_LENGTH = 3; // e.g., 001

const ImageSequence = ({ scrollYProgress }) => {
    const canvasRef = useRef(null);
    const [images, setImages] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState(false);
    const currentProgress = useRef(0);

    // Preload images
    useEffect(() => {
        let isMounted = true;
        const loadImages = async () => {
            const loadedImages = [];
            try {
                const promises = [];
                for (let i = 0; i < TOTAL_FRAMES; i++) {
                    const frameNum = (i + 1).toString().padStart(PAD_LENGTH, '0');
                    const src = `/technology/Technology seq/${FILE_PREFIX}${frameNum}.${FILE_EXT}`;
                    const img = new Image();

                    const promise = new Promise((resolve, reject) => {
                        img.onload = () => resolve(img);
                        img.onerror = () => reject(new Error(`Failed to load ${src}`));
                    });

                    img.src = src;
                    promises.push(promise);
                    loadedImages[i] = img; // Keep order even if loading is async
                }

                // We don't wait for ALL to start rendering, but we want to know if it fails generally
                // For this demo, let's wait for the first few or fail fast.
                // Actually, if the first one fails, we'll assume the sequence is missing and use fallback.
                await new Promise((resolve, reject) => {
                    const tempImg = new Image();
                    tempImg.onload = resolve;
                    tempImg.onerror = reject;
                    tempImg.src = `/technology/Technology seq/${FILE_PREFIX}001.${FILE_EXT}`;
                });

                if (isMounted) {
                    setImages(loadedImages);
                    setIsLoading(false);
                }

            } catch (error) {
                console.warn("Image sequence not found, falling back to procedural renderer.", error);
                if (isMounted) {
                    setLoadError(true);
                    setIsLoading(false);
                }
            }
        };

        loadImages();

        return () => {
            isMounted = false;
        };
    }, []);


    // Smoothly handle resize and initial draw
    useEffect(() => {
        const canvas = canvasRef.current;
        if (canvas) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            draw(currentProgress.current);
        }

        const handleResize = () => {
            if (canvas) {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
                draw(currentProgress.current);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [isLoading, loadError, images]); // Re-bind draw when state changes

    const draw = (progress) => {
        currentProgress.current = progress;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;

        ctx.fillStyle = '#050505'; // Deep black bg
        ctx.fillRect(0, 0, width, height);

        if (isLoading) {
            // Loading Text/Spinner
            ctx.fillStyle = '#333';
            ctx.font = '12px Manrope';
            ctx.textAlign = 'center';
            ctx.fillText("LOADING ASSETS...", width / 2, height / 2);
            return;
        }

        if (loadError || images.length === 0) {
            drawFallback(ctx, width, height, progress);
            return;
        }

        // Draw Image Sequence
        const frameIndex = Math.min(
            TOTAL_FRAMES - 1,
            Math.floor(progress * TOTAL_FRAMES)
        );
        const img = images[frameIndex];

        if (img && img.complete) {
            // "Cover" fit
            const scale = Math.max(width / img.width, height / img.height);
            const x = (width / 2) - (img.width / 2) * scale;
            const y = (height / 2) - (img.height / 2) * scale;
            ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
        }
    };

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        draw(latest);
    });

    const drawFallback = (ctx, width, height, progress) => {
        const w = width;
        const h = height;
        const cx = w / 2;
        const cy = h / 2;

        // Theme: Engineering lines, blueprints
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.lineWidth = 1;

        // Grid
        const gridSize = 50;
        const offset = (progress * 100) % gridSize;

        // Dynamic Grid (moves down)
        ctx.beginPath();
        for (let x = 0; x < w; x += gridSize) {
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
        }
        for (let y = offset; y < h; y += gridSize) {
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
        }
        ctx.stroke();

        // Central "Product" Schematic
        // A rotating cube/box representation
        ctx.save();
        ctx.translate(cx, cy);

        // Rotation based on progress
        const angle = progress * Math.PI * 4; // 2 full rotations
        const scale = 1 + Math.sin(progress * Math.PI) * 0.5; // Pulse

        ctx.strokeStyle = '#00f0ff'; // Cyan/Tech color
        ctx.lineWidth = 2;

        // Simulate 3D box wireframe
        const size = 150 * scale;

        // Front face (simulated)
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);

        // Just drawing a cool geometric shape that changes with scroll
        ctx.beginPath();
        ctx.rect(-size / 2, -size / 2, size, size);
        ctx.stroke();

        // Inner details
        ctx.strokeStyle = 'rgba(0, 240, 255, 0.5)';
        ctx.beginPath();
        ctx.moveTo(-size / 2, -size / 2);
        ctx.lineTo(size / 2, size / 2);
        ctx.moveTo(size / 2, -size / 2);
        ctx.lineTo(-size / 2, size / 2);
        ctx.stroke();

        // Progress indicator ring
        ctx.strokeStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.8, 0, Math.PI * 2 * progress);
        ctx.stroke();

        // Text label
        ctx.fillStyle = '#ffffff';
        ctx.font = '12px Manrope, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`ENGINEERING SEQUENCE // ${(progress * 100).toFixed(0)}%`, 0, size / 2 + 30);

        // Instructions for user
        if (progress < 0.1) {
            ctx.fillStyle = '#888';
            ctx.fillText("Missing images at /technology/Technology seq/", 0, size / 2 + 50);
        }

        ctx.restore();
    };

    return (
        <canvas
            ref={canvasRef}
            className="absolute top-0 left-0 w-full h-full object-cover z-0 pointer-events-none"
        />
    );
};

export default ImageSequence;

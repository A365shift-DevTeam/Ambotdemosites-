import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';
import TextOverlays from './TextOverlays';

const FRAME_COUNT = 240;

interface HeroCanvasProps {
    onSequenceComplete?: (complete: boolean) => void;
}

export default function HeroCanvas({ onSequenceComplete }: HeroCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end'],
    });

    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

    // Notify parent when sequence is complete (past 50% scroll)
    useEffect(() => {
        const unsubscribe = scrollYProgress.on('change', (value) => {
            onSequenceComplete?.(value >= 0.5);
        });
        return () => unsubscribe();
    }, [scrollYProgress, onSequenceComplete]);

    // Preload all frames
    useEffect(() => {
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = new Array(FRAME_COUNT);
            let loadedCount = 0;

            const loadPromises = [];

            for (let i = 1; i <= FRAME_COUNT; i++) {
                const img = new Image();
                const num = i.toString().padStart(3, '0');
                img.src = `/ambot/ezgif-frame-${num}.webp`;

                const loadPromise = new Promise<void>((resolve) => {
                    img.onload = () => {
                        loadedCount++;
                        resolve();
                    };
                    img.onerror = () => resolve();
                });

                loadPromises.push(loadPromise);
                loadedImages[i - 1] = img;
            }

            await Promise.all(loadPromises);
            setImages(loadedImages);
            setIsLoaded(true);
        };

        loadImages();
    }, []);

    // Canvas rendering
    const render = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas || images.length === 0) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const idx = Math.min(FRAME_COUNT - 1, Math.max(0, Math.floor(frameIndex.get())));
        const img = images[idx];

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        if (img && img.complete && img.naturalWidth > 0) {
            // Cover the canvas while maintaining aspect ratio
            const hRatio = canvas.width / img.width;
            const vRatio = canvas.height / img.height;
            const ratio = Math.max(hRatio, vRatio);

            const centerX = (canvas.width - img.width * ratio) / 2;
            const centerY = (canvas.height - img.height * ratio) / 2;

            ctx.drawImage(
                img,
                0, 0, img.width, img.height,
                centerX, centerY, img.width * ratio, img.height * ratio
            );
        }
    }, [images, frameIndex]);

    useEffect(() => {
        if (!isLoaded) return;

        const unsubscribe = frameIndex.on('change', () => {
            requestAnimationFrame(render);
        });

        const handleResize = () => requestAnimationFrame(render);
        window.addEventListener('resize', handleResize);

        // Initial render
        requestAnimationFrame(render);

        return () => {
            unsubscribe();
            window.removeEventListener('resize', handleResize);
        };
    }, [isLoaded, frameIndex, render]);

    return (
        <div
            ref={containerRef}
            className="h-[600vh] relative"
            style={{
                background: 'linear-gradient(180deg, #0B1220 0%, #050505 100%)',
            }}
        >
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                {/* Canvas for image sequence */}
                <canvas
                    ref={canvasRef}
                    className="block w-full h-full"
                    style={{ opacity: isLoaded ? 1 : 0, transition: 'opacity 0.5s ease' }}
                />

                {/* Loading indicator */}
                {!isLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-12 h-12 border-2 border-ambot-green/30 border-t-ambot-green rounded-full animate-spin" />
                            <p className="text-white/50 text-sm font-medium tracking-wider uppercase">
                                Loading Experience...
                            </p>
                        </div>
                    </div>
                )}

                {/* Text overlays synced with scroll */}
                <TextOverlays scrollYProgress={scrollYProgress} />

                {/* Cinematic vignette overlay */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.6) 100%)',
                    }}
                />
            </div>
        </div>
    );
}

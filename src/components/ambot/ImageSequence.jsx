'use client'
import { useRef, useEffect, useState } from 'react'
import { useScroll, useTransform, motion, MotionValue } from 'framer-motion'

const FRAME_COUNT = 240

export default function ImageSequence() {
    const canvasRef = useRef(null)
    const containerRef = useRef(null)
    const [images, setImages] = useState([])

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    })

    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1])

    useEffect(() => {
        const loadImages = async () => {
            // Preload images into an array for sorting
            const orderedImages = new Array(FRAME_COUNT);

            for (let i = 1; i <= FRAME_COUNT; i++) {
                const img = new Image()
                const num = i.toString().padStart(3, '0')
                img.src = `/ambot/ezgif-frame-${num}.webp`
                // No need for onload tracking if we aren't showing a loader
                orderedImages[i - 1] = img
            }
            setImages(orderedImages)
        }
        loadImages()
    }, [])

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        if (!ctx) return

        const render = () => {
            const idx = Math.min(FRAME_COUNT - 1, Math.floor(frameIndex.get()))
            const img = images[idx]

            canvas.width = window.innerWidth
            canvas.height = window.innerHeight

            ctx.clearRect(0, 0, canvas.width, canvas.height)

            if (img && img.complete) {
                const hRatio = canvas.width / img.width
                const vRatio = canvas.height / img.height
                // Use max ratio to cover the screen and remove gaps, removing the previous 0.9 padding
                const ratio = Math.max(hRatio, vRatio)
                const scale = ratio;

                const centerShift_x = (canvas.width - img.width * scale) / 2
                const centerShift_y = (canvas.height - img.height * scale) / 2

                ctx.drawImage(img,
                    0, 0, img.width, img.height,
                    centerShift_x, centerShift_y, img.width * scale, img.height * scale
                )
            }
        }

        const unsubscribe = frameIndex.on("change", () => {
            requestAnimationFrame(render)
        })

        // Resize handler
        const handleResize = () => requestAnimationFrame(render)
        window.addEventListener('resize', handleResize)

        // Initial Tick
        const interval = setInterval(() => requestAnimationFrame(render), 100) // Fallback tick

        return () => {
            unsubscribe()
            window.removeEventListener('resize', handleResize)
            clearInterval(interval)
        }
    }, [images, frameIndex])

    return (
        <div ref={containerRef} className="h-[600vh] relative bg-[#050505]">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas ref={canvasRef} className="block w-full h-full" />
                <StoryOverlays scrollYProgress={scrollYProgress} />
            </div>
        </div>
    )
}

function StoryOverlays({ scrollYProgress }) {
    return (
        <div className="absolute inset-0 pointer-events-none">
            {/* HERO 0-15% */}
            <Section range={[0, 0.15]} progress={scrollYProgress} align="center">
                <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-4 drop-shadow-2xl">
                    Ambot AI
                </h1>
                <p className="text-xl md:text-2xl text-white/80 font-medium">
                    Automation, perfected.
                </p>
                <p className="mt-4 text-sm text-white/50 max-w-md mx-auto">
                    Next-generation autonomous agents, engineered for a world that never sleeps.
                </p>
            </Section>

            {/* ENGINEERING 15-40% */}
            <Section range={[0.15, 0.40]} progress={scrollYProgress} align="left">
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
                    Precision-engineered <br /> for efficiency.
                </h2>
                <div className="h-1 w-20 bg-gradient-to-r from-[--sony-blue] to-[--sony-cyan] mb-6 rounded-full" />
                <p className="text-lg text-white/70 max-w-lg mb-4">
                    Neural networks, adaptive logic, and optimized workflows deliver instant results.
                </p>
                <p className="text-sm text-white/50">
                    Every process is tuned for speed, accuracy, and reliability.
                </p>
            </Section>

            {/* NOISE CANCELLING 40-65% */}
            <Section range={[0.40, 0.65]} progress={scrollYProgress} align="right">
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 text-right">
                    Adaptive intelligence, <br /> redefined.
                </h2>
                <div className="flex flex-col items-end gap-2 text-right">
                    <FeatureItem>Multi-modal analysis processing inputs in real-time</FeatureItem>
                    <FeatureItem>Dynamic learning adjusts to your business needs</FeatureItem>
                    <FeatureItem>Your workflow stays pure—errors, delays, and friction fade away</FeatureItem>
                </div>
            </Section>

            {/* SOUND 65-85% */}
            <Section range={[0.65, 0.85]} progress={scrollYProgress} align="left">
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
                    Limitless, lifelike autonomy.
                </h2>
                <p className="text-lg text-white/70 max-w-lg mb-4">
                    High-performance models unlock insights, depth, and value in every task.
                </p>
                <p className="text-sm text-[--sony-cyan] uppercase tracking-widest font-bold">
                    AI-Enhanced Scalability
                </p>
            </Section>

            {/* REASSEMBLY 85-100% */}
            <Section range={[0.85, 1.0]} progress={scrollYProgress} align="center">
                <h2 className="text-5xl md:text-7xl font-bold text-white mb-6">
                    Automate everything. <br /> Feel nothing else.
                </h2>
                <p className="text-xl text-white/60 mb-8">
                    Ambot AI. Designed for growth, crafted for impact.
                </p>
                <button className="pointer-events-auto px-8 py-4 rounded-full text-lg font-bold text-white bg-gradient-to-r from-[--sony-blue] to-[--sony-cyan] shadow-[0_0_30px_rgba(0,80,255,0.4)] hover:shadow-[0_0_50px_rgba(0,80,255,0.6)] hover:scale-105 transition-all">
                    Experience Ambot AI
                </button>
                <a href="#" className="pointer-events-auto mt-6 text-sm text-white/40 hover:text-white transition-colors border-b border-transparent hover:border-white/40 pb-0.5">
                    See full specs
                </a>
            </Section>
        </div>
    )
}

function Section({ range, progress, children, align }) {
    const opacity = useTransform(progress,
        [range[0], range[0] + 0.05, range[1] - 0.05, range[1]],
        [0, 1, 1, 0]
    )
    const y = useTransform(progress,
        [range[0], range[0] + 0.05, range[1] - 0.05, range[1]],
        [50, 0, 0, -50]
    )
    const scale = useTransform(progress,
        [range[0], range[0] + 0.05],
        [0.9, 1]
    )

    const alignments = {
        left: 'items-start text-left pl-10 md:pl-32',
        center: 'items-center text-center px-4',
        right: 'items-end text-right pr-10 md:pr-32'
    }

    // Only render if within range visually (optional optimization, but opacity handles it)
    return (
        <motion.div
            style={{ opacity, y, scale }}
            className={`absolute inset-0 flex flex-col justify-center ${alignments[align]}`}
        >
            {children}
        </motion.div>
    )
}

function FeatureItem({ children }) {
    return (
        <p className="text-lg text-white/80 border-r-2 border-[--sony-cyan] pr-4 my-1">
            {children}
        </p>
    )
}

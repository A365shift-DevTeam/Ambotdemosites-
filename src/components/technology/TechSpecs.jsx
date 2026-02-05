import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Cpu, Zap, Maximize, Shield, Activity, Wifi, ArrowRight, ChevronRight } from 'lucide-react';

const FadeIn = ({ children, delay = 0, className = "" }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }} // Bezier for "apple-like" smooth
            className={className}
        >
            {children}
        </motion.div>
    );
};

const TechSpecs = () => {
    return (
        <div className="relative z-10 bg-[#020202] text-white overflow-hidden">

            {/* Background Ambient Glows */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[20%] right-[10%] w-[600px] h-[600px] bg-cyan-900/10 rounded-full blur-[120px]" />
            </div>

            {/* SECTION 1: INTRODUCTION */}
            <section className="relative py-40 px-6 md:px-20 max-w-[1600px] mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-end">
                    <FadeIn>
                        <h2 className="text-6xl md:text-8xl font-medium tracking-tighter leading-[0.9]" style={{ fontFamily: "'Cinzel', serif" }}>
                            Beyond <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">
                                silicon.
                            </span>
                        </h2>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <p className="text-xl md:text-2xl text-gray-400 font-light leading-relaxed max-w-xl" style={{ fontFamily: "'Manrope', sans-serif" }}>
                            The T-1000 isn’t just a processor. It’s a dedicated neural engine architected to predict your workflow.
                            <br /><br />
                            <span className="text-white">Zero latency. Infinite scale.</span>
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* SECTION 2: BENTO GRID FEATURES */}
            <section className="py-20 px-6 md:px-20 max-w-[1600px] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Large Card */}
                    <FadeIn className="md:col-span-2 relative group overflow-hidden rounded-3xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all duration-500 min-h-[400px]">
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="p-10 h-full flex flex-col justify-between relative z-10">
                            <Cpu className="w-12 h-12 text-cyan-400 mb-4" />
                            <div>
                                <h3 className="text-3xl font-semibold mb-2" style={{ fontFamily: "'Cinzel', serif" }}>5nm Neural Architecture</h3>
                                <p className="text-gray-400 max-w-md" style={{ fontFamily: "'Manrope', sans-serif" }}>The highest transistor density in a commercial desktop unit, allowing for 40% greater thermal efficiency under peak load.</p>
                            </div>
                        </div>
                    </FadeIn>

                    {/* Tall Card */}
                    <FadeIn delay={0.1} className="md:col-span-1 relative group overflow-hidden rounded-3xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all duration-500 min-h-[400px]">
                        <div className="absolute inset-0 bg-gradient-to-bl from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="p-10 h-full flex flex-col justify-between relative z-10">
                            <Zap className="w-12 h-12 text-purple-400 mb-4" />
                            <div>
                                <h3 className="text-3xl font-semibold mb-2" style={{ fontFamily: "'Cinzel', serif" }}>128 Cores</h3>
                                <p className="text-gray-400" style={{ fontFamily: "'Manrope', sans-serif" }}>Hyper-threaded simultaneous multi-processing.</p>
                            </div>
                        </div>
                    </FadeIn>

                    {/* Standard Cards */}
                    {[
                        { icon: Maximize, title: "8K Native", desc: "Hardware decoding.", color: "text-green-400" },
                        { icon: Shield, title: "Enclave", desc: "Military-grade encryption.", color: "text-blue-400" },
                        { icon: Wifi, title: "Wi-Fi 7", desc: "Ultra-low latency.", color: "text-yellow-400" }
                    ].map((item, i) => (
                        <FadeIn key={i} delay={0.2 + (i * 0.1)} className="relative group overflow-hidden rounded-3xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all duration-500 p-8 min-h-[240px] flex flex-col justify-between">
                            <div className="absolute inset-0 bg-white/[0.02] scale-0 group-hover:scale-100 transition-transform duration-500 rounded-3xl origin-bottom-right" />
                            <item.icon className={`w-8 h-8 ${item.color} relative z-10`} />
                            <div className="relative z-10">
                                <h3 className="text-xl font-semibold mb-1" style={{ fontFamily: "'Cinzel', serif" }}>{item.title}</h3>
                                <p className="text-sm text-gray-500" style={{ fontFamily: "'Manrope', sans-serif" }}>{item.desc}</p>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </section>

            {/* SECTION 3: TECHNICAL SPECIFICATIONS (Data Sheet Style) */}
            <section className="py-40 px-6 md:px-20 border-t border-white/5 bg-[#030303]">
                <div className="max-w-[1200px] mx-auto">
                    <FadeIn>
                        <h3 className="text-sm text-cyan-500 mb-12 uppercase tracking-[0.2em]" style={{ fontFamily: "'Cinzel', serif" }}>Technical Datasheet</h3>
                    </FadeIn>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-0">
                        {[
                            { label: "Processor Node", value: "3nm Enhanced" },
                            { label: "Neural Engine", value: "64-Core // Gen 4" },
                            { label: "Memory Bandwidth", value: "800 GB/s" },
                            { label: "Max Power Draw", value: "140W TDP" },
                            { label: "I/O Throughput", value: "40 GB/s Thunderbolt" },
                            { label: "Display Support", value: "Triple 8K @ 60Hz" },
                            { label: "Instruction Set", value: "ARMv9.2-A" },
                            { label: "Thermal Ceiling", value: "105°C (Safe)" },
                        ].map((spec, i) => (
                            <FadeIn key={i} delay={i * 0.05} className="group flex justify-between items-baseline py-6 border-b border-white/5 hover:border-white/20 transition-colors">
                                <span className="text-gray-500 font-medium group-hover:text-white transition-colors duration-300" style={{ fontFamily: "'Manrope', sans-serif" }}>{spec.label}</span>
                                <span className="text-xl font-light tracking-wide" style={{ fontFamily: "'Manrope', sans-serif" }}>{spec.value}</span>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* SECTION 4: CINEMATIC CALL TO ACTION */}
            <section className="relative py-40 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#020202] via-transparent to-[#020202] z-10" />
                <div
                    className="absolute inset-0 opacity-40 z-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')" }}
                /> {/* Abstract Abstract Tech Background */}

                <div className="relative z-20 text-center max-w-4xl px-6">
                    <FadeIn>
                        <h2 className="text-5xl md:text-7xl font-semibold mb-8 tracking-tighter" style={{ fontFamily: "'Cinzel', serif" }}>
                            The future is <br /> waiting.
                        </h2>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
                            <button className="group relative px-8 py-4 bg-white text-black rounded-full font-semibold text-lg overflow-hidden transition-transform active:scale-95">
                                <span className="relative z-10 flex items-center gap-2">
                                    Configurate Now <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </span>
                                <div className="absolute inset-0 bg-cyan-400 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                            </button>

                            <button className="text-white/70 hover:text-white flex items-center gap-2 transition-colors">
                                View Full Comparison <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* MINIMAL FOOTER */}
            <footer className="py-12 px-6 md:px-20 border-t border-white/5 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-gray-600 text-sm">
                <p>&copy; {new Date().getFullYear()} T-Series.</p>
                <div className="flex gap-8 mt-4 md:mt-0">
                    <a href="#" className="hover:text-white transition-colors">Privacy</a>
                    <a href="#" className="hover:text-white transition-colors">Legal</a>
                    <a href="#" className="hover:text-white transition-colors">Warranty</a>
                </div>
            </footer>
        </div>
    );
};

export default TechSpecs;

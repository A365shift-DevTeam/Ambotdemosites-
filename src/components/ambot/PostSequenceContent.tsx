import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Cloud, Cpu, Shield, Rocket, Headphones, Cog } from 'lucide-react';
import { ambotData } from '../../data/product';
import BotShowcase from './BotShowcase';
import SmartFastSection from './SmartFastSection';

export default function PostSequenceContent() {
    return (
        <div className="relative z-10 bg-deep-tech-dark">
            {/* 1. Smart Fast Always With You (Tagline) */}
            <SmartFastSection />

            {/* 2. Bot Showcase (ZigZag) */}
            <BotShowcase />

            {/* 3. Technology / How it Works */}
            <TechnologySection />

            {/* 4. Use Cases & Performance */}
            <UseCasesSection />
            <PerformanceSection />
        </div>
    );
}

function TechnologySection() {
    const features = [
        { name: 'Neural Processing', value: '8B Parameters', icon: Cpu },
        { name: 'Response Time', value: '<100ms', icon: Zap },
        { name: 'Accuracy Rate', value: '99.9%', icon: Shield },
        { name: 'Cloud Uptime', value: '99.99%', icon: Cloud },
    ];

    return (
        <section className="py-32 px-6 md:px-16 lg:px-32">
            <div className="max-w-[1400px] mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20"
                >
                    <p className="text-ambot-green text-sm uppercase tracking-[0.3em] mb-4 font-medium">
                        Technology
                    </p>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-display">
                        How AMBOT Works
                    </h2>
                    <p className="text-white/50 text-lg max-w-2xl mx-auto">
                        Advanced AI architecture powering next-generation automation
                    </p>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="relative group"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-ambot-green/10 to-ambot-blue/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
                            <div className="relative p-8 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm hover:border-ambot-green/30 transition-all duration-300">
                                <feature.icon className="w-8 h-8 text-ambot-green mb-4" strokeWidth={1.5} />
                                <div className="text-3xl md:text-4xl font-bold text-white mb-2 font-display">
                                    {feature.value}
                                </div>
                                <div className="text-white/40 text-sm uppercase tracking-wider">
                                    {feature.name}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function UseCasesSection() {
    const useCases = [
        {
            title: 'Productivity',
            description: 'Automate repetitive tasks and focus on what matters. Let AMBOT handle the busywork while you drive innovation.',
            icon: Rocket,
            gradient: 'from-ambot-green to-emerald-400',
        },
        {
            title: 'Support',
            description: '24/7 intelligent assistance for your team and customers. Instant responses, accurate solutions, always available.',
            icon: Headphones,
            gradient: 'from-ambot-blue to-cyan-400',
        },
        {
            title: 'Automation',
            description: 'End-to-end workflow automation with zero manual intervention. From trigger to completion, fully autonomous.',
            icon: Cog,
            gradient: 'from-purple-500 to-pink-400',
        },
    ];

    return (
        <section className="py-32 px-6 md:px-16 lg:px-32 bg-gradient-to-b from-deep-tech-dark to-[#050505]">
            <div className="max-w-[1400px] mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20"
                >
                    <p className="text-ambot-blue text-sm uppercase tracking-[0.3em] mb-4 font-medium">
                        Use Cases
                    </p>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-display">
                        Powered by Purpose
                    </h2>
                    <p className="text-white/50 text-lg max-w-2xl mx-auto">
                        Discover how AMBOT transforms every aspect of your workflow
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {useCases.map((useCase, index) => (
                        <motion.div
                            key={useCase.title}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: index * 0.15 }}
                            className="group relative"
                        >
                            <div className={`absolute -inset-1 rounded-3xl bg-gradient-to-br ${useCase.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-2xl`} />
                            <div className="relative h-full p-10 rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-sm hover:border-white/10 transition-all duration-500">
                                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${useCase.gradient} mb-6 shadow-lg`}>
                                    <useCase.icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4 font-display">
                                    {useCase.title}
                                </h3>
                                <p className="text-white/50 leading-relaxed">
                                    {useCase.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function PerformanceSection() {
    const metrics = [
        { label: 'Speed', value: '10x', description: 'Faster than manual processes' },
        { label: 'Reliability', value: '99.99%', description: 'Enterprise-grade uptime' },
        { label: 'Intelligence', value: 'Adaptive', description: 'Learns from every interaction' },
    ];

    return (
        <section className="py-32 px-6 md:px-16 lg:px-32 bg-[#050505]">
            <div className="max-w-[1200px] mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20"
                >
                    <p className="text-ambot-green text-sm uppercase tracking-[0.3em] mb-4 font-medium">
                        Performance
                    </p>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-display">
                        Unmatched Power
                    </h2>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-12">
                    {metrics.map((metric, index) => (
                        <motion.div
                            key={metric.label}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="text-center"
                        >
                            <div className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-ambot-green to-ambot-blue bg-clip-text text-transparent mb-4 font-display">
                                {metric.value}
                            </div>
                            <div className="text-white text-xl font-semibold mb-2">
                                {metric.label}
                            </div>
                            <div className="text-white/40 text-sm">
                                {metric.description}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

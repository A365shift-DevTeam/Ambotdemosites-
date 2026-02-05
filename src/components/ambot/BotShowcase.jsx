import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import {
    Layers,
    GitMerge,
    Files,
    FileText,
    Image,
    Projector,
    Users,
    ArrowRight
} from 'lucide-react';

const bots = [
    {
        title: "Consolidation",
        description: "Combines data from multiple Excel sheets or workbooks into a single, comprehensive file for effortless budget reporting and analysis.",
        icon: Layers,
        color: "from-blue-500 to-cyan-400"
    },
    {
        title: "Merge Master",
        description: "Automates data merging and random consolidation based on custom criteria, reducing errors and saving hours of manual work.",
        icon: GitMerge,
        color: "from-purple-500 to-pink-400"
    },
    {
        title: "File Splitter",
        description: "Divides large datasets into manageable files based on specific column data, perfect for distributing departmental records.",
        icon: Files,
        color: "from-amber-400 to-orange-500"
    },
    {
        title: "DocCraft",
        description: "Automates document creation using PowerPoint templates and Excel data, significantly reducing time spent on manual reports.",
        icon: FileText,
        color: "from-emerald-400 to-teal-500"
    },
    {
        title: "Image Compressor",
        description: "Efficiently resizes and compresses high-quality images for web optimization without compromising visual fidelity.",
        icon: Image,
        color: "from-rose-500 to-red-400"
    },
    {
        title: "Sheet to Slide",
        description: "Seamlessly converts Excel data into formatted PowerPoint slides, ensuring clear and effective presentations automatically.",
        icon: Projector,
        color: "from-indigo-400 to-cyan-400"
    },
    {
        title: "Work Allocation",
        description: "Automatically distributes tasks among team members based on capacity or random order, ensuring balanced workloads.",
        icon: Users,
        color: "from-fuchsia-500 to-purple-500"
    }
];

export default function BotShowcase() {
    return (
        <section className="relative z-10 bg-[#050505] py-32 px-6 overflow-hidden">
            {/* Background Ambient Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[--sony-cyan] opacity-[0.03] blur-[150px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto relative">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-32"
                >
                    <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
                        Intelligent <span className="text-transparent bg-clip-text bg-gradient-to-r from-[--sony-blue] to-[--sony-cyan]">Modules</span>
                    </h2>
                    <p className="text-white/50 text-xl max-w-2xl mx-auto">
                        Powering your workflow with precision automation tools designed for enterprise scale.
                    </p>
                </motion.div>

                <div className="relative flex flex-col gap-24 md:gap-40">
                    {/* Central Line */}
                    <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-x-1/2" />

                    {bots.map((bot, index) => (
                        <BotCard key={index} bot={bot} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function BotCard({ bot, index }) {
    const isEven = index % 2 === 0;
    const Icon = bot.icon;

    return (
        <div className={`relative flex items-center ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row-reverse gap-8 md:gap-0`}>

            {/* Timeline Dot */}
            <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full border border-white/10 bg-[#050505] flex items-center justify-center z-20">
                <div className="w-2 h-2 rounded-full bg-[--sony-cyan] shadow-[0_0_10px_var(--sony-cyan)]" />
            </div>

            {/* Content Card */}
            <motion.div
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className={`w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] ml-auto md:mx-0 relative group`}
            >
                <div className={`
                    absolute -inset-1 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl
                    bg-gradient-to-r ${bot.color} opacity-20
                `} />

                <div className="relative p-8 md:p-10 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-sm overflow-hidden hover:bg-white/[0.06] transition-colors duration-300 flex flex-col items-center text-center">

                    {/* Header */}
                    <div className="flex flex-col items-center gap-6 mb-6">
                        <div className={`p-4 rounded-2xl bg-gradient-to-br ${bot.color} bg-opacity-10 text-white shadow-lg`}>
                            <Icon size={32} strokeWidth={1.5} />
                        </div>
                        <h3 className="text-2xl md:text-3xl font-bold text-white tracking-wide">
                            {bot.title}
                        </h3>
                    </div>

                    {/* Description */}
                    <p className="text-white/60 leading-relaxed text-lg mb-8 max-w-md">
                        {bot.description}
                    </p>

                    {/* Action */}
                    <div className="flex items-center gap-2 text-[--sony-cyan] font-medium opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                        <span>Explore Module</span>
                        <ArrowRight size={16} />
                    </div>

                    {/* Decorative Gradient Blob */}
                    <div className={`absolute -right-20 -bottom-20 w-64 h-64 rounded-full bg-gradient-to-br ${bot.color} opacity-[0.05] group-hover:opacity-[0.1] blur-3xl transition-opacity duration-500`} />
                </div>
            </motion.div>
        </div>
    );
}

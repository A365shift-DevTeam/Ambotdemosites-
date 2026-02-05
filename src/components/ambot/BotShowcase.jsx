import React from 'react';
import { motion } from 'framer-motion';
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
        <section className="relative z-10 bg-[#050505] py-32 px-8 md:px-20">
            <div className="max-w-[1400px] mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-24"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-[Cinzel]">
                        Intelligent Modules
                    </h2>
                    <p className="text-white/50 text-lg max-w-2xl mx-auto font-sans">
                        Powering your workflow with precision automation tools designed for enterprise scale.
                    </p>
                </motion.div>

                <div className="grid grid-cols-[repeat(auto-fit,minmax(350px,1fr))] gap-8">
                    {bots.map((bot, index) => (
                        <BotCard key={index} bot={bot} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function BotCard({ bot, index }) {
    const Icon = bot.icon;

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative h-full"
        >
            <div className={`
                absolute -inset-0.5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-lg
                bg-gradient-to-r ${bot.color} opacity-20
            `} />

            <div className="relative h-full p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-sm hover:bg-white/[0.05] transition-all duration-300 flex flex-col items-center text-center">

                <div className={`
                    p-4 rounded-2xl bg-gradient-to-br ${bot.color} bg-opacity-10 text-white shadow-lg mb-6
                    transform group-hover:scale-110 transition-transform duration-300
                `}>
                    <Icon size={32} strokeWidth={1.5} />
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 tracking-wide font-[Cinzel]">
                    {bot.title}
                </h3>

                <p className="text-white/60 leading-relaxed text-base mb-8 flex-grow font-sans">
                    {bot.description}
                </p>

                <div className="flex items-center gap-2 text-[--sony-cyan] font-medium text-sm group-hover:translate-x-1 transition-transform duration-300">
                    <span>Explore Module</span>
                    <ArrowRight size={16} />
                </div>
            </div>
        </motion.div>
    );
}

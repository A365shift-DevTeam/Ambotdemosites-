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
    FileDiff,
    ArrowRight
} from 'lucide-react';

const bots = [
    {
        title: "Consolidation",
        description: "Combines data from multiple Excel sheets or workbooks into a single, comprehensive Excel file, making it easy to analyze aggregated information.",
        icon: Layers,
        color: "from-blue-500 to-cyan-400",
        accent: "text-blue-400"
    },
    {
        title: "Merge Master",
        description: "Automates data merging and random consolidation based on criteria. Simplifying the data consolidation process enables efficient management of large datasets.",
        icon: GitMerge,
        color: "from-purple-500 to-pink-400",
        accent: "text-purple-400"
    },
    {
        title: "File Splitter",
        description: "Divides a single Excel sheet into multiple sheets or files based on specific column data, facilitating better data management.",
        icon: Files,
        color: "from-amber-400 to-orange-500",
        accent: "text-amber-400"
    },
    {
        title: "DocCraft",
        description: "Automates document creation using PowerPoint templates and Excel data entries. Significantly reducing time and effort in document management.",
        icon: FileText,
        color: "from-emerald-400 to-teal-500",
        accent: "text-emerald-400"
    },
    {
        title: "Image Compressor",
        description: "Efficiently resizes and compresses high-quality images without compromising their original quality. Ideal for web optimization.",
        icon: Image,
        color: "from-rose-500 to-red-400",
        accent: "text-rose-400"
    },
    {
        title: "Sheet to Slide",
        description: "Seamlessly converts data from Excel sheets into well-formatted PowerPoint slides for meetings or presentations.",
        icon: Projector,
        color: "from-indigo-400 to-cyan-400",
        accent: "text-indigo-400"
    },
    {
        title: "Work Allocation",
        description: "Automatically distributes tasks listed in an Excel sheet among team members based on sequence or random order.",
        icon: Users,
        color: "from-fuchsia-500 to-purple-500",
        accent: "text-fuchsia-400"
    },
    {
        title: "File Comparison",
        description: "Automates the process of comparing two Excel files to quickly identify and highlight differences.",
        icon: FileDiff,
        color: "from-orange-500 to-red-500",
        accent: "text-orange-500"
    }
];

// Glassmorphism card style
const glassCardStyle = {
    background: 'rgba(15, 15, 20, 0.7)',
    backdropFilter: 'blur(20px) saturate(1.4)',
    WebkitBackdropFilter: 'blur(20px) saturate(1.4)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '24px',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
    padding: '2rem'
};

export default function BotShowcase() {
    return (
        <section
            className="relative py-20 px-6 md:px-16 overflow-hidden"
            style={{
                zIndex: 20,
                background: 'transparent'
            }}
        >
            <div className="max-w-[1400px] mx-auto">
                <div className="flex flex-col gap-32">
                    {bots.map((bot, index) => (
                        <BotRow key={index} bot={bot} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function BotRow({ bot, index }) {
    const isEven = index % 2 === 0;
    const Icon = bot.icon;

    return (
        <div className={`flex flex-col items-center gap-12 lg:gap-16 ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>

            {/* Visual Side - Placeholder for Traveling Bot */}
            <motion.div
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-20%" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="flex-1 w-full flex justify-center items-center relative"
                style={{ zIndex: 15 }}
            >
                {/* Decorative Glow - visible behind glass */}
                <div className={`absolute inset-0 blur-[100px] opacity-30 bg-gradient-to-r ${bot.color} rounded-full transform scale-75`} />

                <div className="relative w-full max-w-[400px]">
                    {/* Placeholder space for Traveling Bot */}
                    <div className="w-[280px] h-[280px] mx-auto flex items-center justify-center">
                        {/* Traveling bot will appear here during scroll */}
                    </div>

                    {/* Floating Badge with Bot Icon - Glass effect */}
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                        className={`absolute -bottom-4 ${isEven ? '-right-4' : '-left-4'}`}
                        style={{
                            ...glassCardStyle,
                            padding: '1.5rem',
                            zIndex: 25
                        }}
                    >
                        <div className={`p-3 rounded-xl bg-gradient-to-br ${bot.color}`}>
                            <Icon size={32} className="text-white" />
                        </div>
                    </motion.div>
                </div>
            </motion.div>

            {/* Content Side - Glassmorphic Card */}
            <motion.div
                initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-20%" }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                className="flex-1 w-full"
                style={{
                    ...glassCardStyle,
                    zIndex: 25
                }}
            >
                <div className="flex items-center gap-4 mb-6">
                    <span className={`text-sm font-bold uppercase tracking-[0.2em] ${bot.accent}`}>
                        Bot 0{index + 1}
                    </span>
                    <div className={`h-px flex-1 bg-gradient-to-r ${bot.color} opacity-50`} />
                </div>

                <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 font-display leading-tight">
                    {bot.title}
                </h3>

                <p className="text-lg text-white/70 leading-relaxed mb-8">
                    {bot.description}
                </p>

                <div className="flex flex-wrap gap-4">
                    <button
                        className="group px-6 py-3 rounded-full flex items-center gap-3 transition-all duration-300"
                        style={{
                            background: 'rgba(255, 255, 255, 0.05)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            backdropFilter: 'blur(10px)'
                        }}
                    >
                        <span className="text-white font-medium">Explore Features</span>
                        <ArrowRight className="w-5 h-5 text-white/50 group-hover:text-white group-hover:translate-x-1 transition-all" />
                    </button>

                    <button className="px-6 py-3 rounded-full text-white/50 hover:text-white transition-colors text-sm font-medium uppercase tracking-wider">
                        View Documentation
                    </button>
                </div>
            </motion.div>
        </div>
    );
}

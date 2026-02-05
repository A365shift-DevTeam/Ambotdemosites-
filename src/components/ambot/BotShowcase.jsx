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
import AmbotLogo from '../../assets/Ambot logo png.png';

const bots = [
    {
        title: "Consolidation",
        description: "Combines data from multiple Excel sheets or workbooks into a single, comprehensive Excel file, making it easy to analyze aggregated information. For example, consolidate monthly expense data from various departments to create a detailed budget report effortlessly.",
        icon: Layers,
        color: "from-blue-500 to-cyan-400",
        accent: "text-blue-400"
    },
    {
        title: "Merge Master",
        description: "Automates data merging and random consolidation based on criteria. Simplifying the data consolidation process enables efficient management of large datasets, reducing manual effort and minimizing errors.",
        icon: GitMerge,
        color: "from-purple-500 to-pink-400",
        accent: "text-purple-400"
    },
    {
        title: "File Splitter",
        description: "Divides a single Excel sheet into multiple sheets or files based on specific column data, facilitating better data management. Splits large datasets like employee records into separate files per department efficiently.",
        icon: Files,
        color: "from-amber-400 to-orange-500",
        accent: "text-amber-400"
    },
    {
        title: "DocCraft",
        description: "Automates document creation using PowerPoint templates and Excel data entries. This tool simplifies tasks that traditionally require manual intervention, significantly reducing time and effort in document management.",
        icon: FileText,
        color: "from-emerald-400 to-teal-500",
        accent: "text-emerald-400"
    },
    {
        title: "Image Compressor",
        description: "Efficiently resizes and compresses high-quality images without compromising their original quality. This tool is ideal for users needing to manage large volumes of images for web optimization and storage reduction.",
        icon: Image,
        color: "from-rose-500 to-red-400",
        accent: "text-rose-400"
    },
    {
        title: "Sheet to Slide",
        description: "Seamlessly converts data from Excel sheets into well-formatted PowerPoint slides. It automates the transfer process, ensuring data is presented clearly for meetings or presentations, saving time and enhancing productivity.",
        icon: Projector,
        color: "from-indigo-400 to-cyan-400",
        accent: "text-indigo-400"
    },
    {
        title: "Work Allocation",
        description: "Automatically distributes tasks listed in an Excel sheet among team members based on sequence or random order. This ensures a balanced distribution of work and efficient resource allocation.",
        icon: Users,
        color: "from-fuchsia-500 to-purple-500",
        accent: "text-fuchsia-400"
    },
    {
        title: "File Comparison",
        description: "Automates the process of comparing two Excel files to quickly identify and highlight differences. Streamlines data validation tasks, improves accuracy, and reduces the manual effort involved in file comparisons.",
        icon: FileDiff,
        color: "from-orange-500 to-red-500",
        accent: "text-orange-500"
    }
];

export default function BotShowcase() {
    return (
        <section className="relative z-10 bg-[#050505] py-20 px-6 md:px-16 overflow-hidden">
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
        <div className={`p-4 flex flex-col items-center gap-12 lg:gap-24 ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>

            {/* Visual Side (Ambot Icon) */}
            <motion.div
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-20%" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="flex-1 w-full flex justify-center items-center relative"
            >
                {/* Decorative Glow */}
                <div className={`absolute inset-0 blur-[80px] opacity-20 bg-gradient-to-r ${bot.color} rounded-full transform scale-75`} />

                <div className="relative z-10 w-full max-w-[400px]">
                    {/* PLACEHOLDER for Traveling Bot to visit */}
                    <div className="w-[280px] h-[250px] mx-auto flex items-center justify-center">
                        {/* Static image removed to allow Traveling Bot to be the sole actor */}
                    </div>

                    {/* Floating Badge with Bot Icon */}
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                        className={`absolute -bottom-6 ${isEven ? '-right-6' : '-left-6'} p-6 rounded-2xl bg-[#0B1220] border border-white/10 shadow-2xl backdrop-blur-xl`}
                    >
                        <div className={`p-3 rounded-xl bg-gradient-to-br ${bot.color} bg-opacity-20`}>
                            <Icon size={32} className="text-white" />
                        </div>
                    </motion.div>
                </div>
            </motion.div>

            {/* Content Side */}
            <motion.div
                initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-20%" }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                className="flex-1 w-full text-left"
            >
                <div className="flex items-center gap-4 mb-6">
                    <span className={`text-sm font-bold uppercase tracking-[0.2em] ${bot.accent}`}>
                        Bot 0{index + 1}
                    </span>
                    <div className={`h-px flex-1 bg-gradient-to-r ${bot.color} opacity-50`} />
                </div>

                <h3 className="text-4xl md:text-5xl font-bold text-white mb-8 font-display leading-tight">
                    {bot.title}
                </h3>

                <p className="text-lg md:text-xl text-white/60 leading-relaxed mb-10">
                    {bot.description}
                </p>

                <div className="flex flex-wrap gap-4">
                    <button className="group px-8 py-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 flex items-center gap-3">
                        <span className="text-white font-medium">Explore Features</span>
                        <ArrowRight className="w-5 h-5 text-white/50 group-hover:text-white group-hover:translate-x-1 transition-all" />
                    </button>

                    <button className="px-8 py-4 rounded-full text-white/40 hover:text-white transition-colors text-sm font-medium uppercase tracking-wider">
                        View Documentation
                    </button>
                </div>
            </motion.div>
        </div>
    );
}

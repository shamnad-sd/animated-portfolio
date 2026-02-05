"use client";

import { motion } from "framer-motion";

const projects = [
    {
        title: "Neon Pulse",
        category: "Web Application",
        description: "Real-time rhythmic visualization platform.",
        year: "2024",
    },
    {
        title: "Aether Lens",
        category: "Interactive Experience",
        description: "WebGL powered product showcase.",
        year: "2023",
    },
    {
        title: "Orbit UI",
        category: "Design System",
        description: "Comprehensive React component library.",
        year: "2023",
    },
    {
        title: "Zenith",
        category: "E-commerce",
        description: "Minimalist shopping experience.",
        year: "2022",
    }
];

export default function Projects() {
    return (
        <section className="relative min-h-screen bg-[#121212] py-32 px-4 md:px-12 z-20">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold text-white mb-24 tracking-tight"
                >
                    Selected Works
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            className="group relative preserve-3d"
                            whileHover={{ scale: 1.02 }}
                        >
                            <div
                                className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 shadow-2xl backdrop-blur-sm group-hover:border-white/20 transition-all duration-500 transform-gpu"
                                style={{ transformStyle: 'preserve-3d' }}
                            >
                                {/* Placeholder for project image */}
                                <div className="absolute inset-0 bg-white/5 group-hover:bg-white/10 transition-colors duration-500" />

                                {/* Glassmorphism Badge */}
                                <div className="absolute top-6 left-6 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/10 text-xs text-white uppercase tracking-wider">
                                    {project.year}
                                </div>
                            </div>

                            <h3 className="text-3xl font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
                                {project.title}
                            </h3>
                            <p className="text-gray-400 text-lg mb-1">{project.category}</p>
                            <p className="text-gray-500">{project.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

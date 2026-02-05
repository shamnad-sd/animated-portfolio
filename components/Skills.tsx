"use client";

import { motion } from "framer-motion";
import {
    SiReact,
    SiNextdotjs,
    SiTypescript,
    SiTailwindcss,
    SiNodedotjs,
    SiPostgresql,
    SiFramer,
    SiGit
} from "react-icons/si";

const skills = [
    { name: "React", icon: SiReact, color: "#61DAFB" },
    { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
    { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38B2AC" },
    { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
    { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
    { name: "Framer Motion", icon: SiFramer, color: "#0055FF" },
    { name: "Git", icon: SiGit, color: "#F05032" },
];

export default function Skills() {
    return (
        <section className="relative bg-[#0a0a0a] py-32 px-4 md:px-12 z-20 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold text-white mb-20 tracking-tight text-center md:text-left"
                >
                    Technical Arsenal
                </motion.h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05, duration: 0.4 }}
                            className="flex flex-col items-center justify-center p-8 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all duration-300 group"
                        >
                            <skill.icon
                                className="text-5xl md:text-6xl mb-4 transition-colors duration-300 group-hover:scale-110"
                                style={{ color: "gray" }} // Default color
                            />
                            <span className="text-gray-400 font-medium group-hover:text-white transition-colors">
                                {skill.name}
                            </span>

                            {/* Hover Glow Effect */}
                            <style jsx>{`
                .group:hover svg {
                  color: ${skill.color} !important;
                  filter: drop-shadow(0 0 10px ${skill.color}80);
                }
              `}</style>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

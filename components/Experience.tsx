"use client";

import { motion } from "framer-motion";

const experience = [
    {
        company: "Tech Innovators Inc.",
        role: "Senior Creative Developer",
        period: "2023 - Present",
        description: "Leading the frontend team in building immersive web experiences for Fortune 500 clients. Spearheaded the adoption of WebGL and React Three Fiber."
    },
    {
        company: "Digital Dreams Studio",
        role: "Full Stack Developer",
        period: "2021 - 2023",
        description: "Developed and maintained multiple high-traffic e-commerce platforms. Optimized site performance, achieving a 40% reduction in load times."
    },
    {
        company: "Creative Solutions",
        role: "Junior Web Developer",
        period: "2019 - 2021",
        description: "Collaborated with designers to translate Figma prototypes into pixel-perfect responsive websites. Built reusable component libraries."
    }
];

export default function Experience() {
    return (
        <section className="relative bg-[#0a0a0a] py-32 px-4 md:px-12 z-20 text-white">
            <div className="max-w-4xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold mb-16 tracking-tight text-center md:text-left"
                >
                    Professional Journey
                </motion.h2>

                <div className="relative border-l border-white/10 ml-4 md:ml-6 space-y-12">
                    {experience.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="relative pl-8 md:pl-12"
                        >
                            {/* Timeline Dot */}
                            <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" />

                            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors duration-300">
                                <span className="text-sm font-mono text-blue-400 mb-2 block">{exp.period}</span>
                                <h3 className="text-2xl font-bold mb-1">{exp.role}</h3>
                                <h4 className="text-xl text-gray-400 mb-4">{exp.company}</h4>
                                <p className="text-gray-400 leading-relaxed">
                                    {exp.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

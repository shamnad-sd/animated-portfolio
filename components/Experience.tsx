"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FaBriefcase, FaRocket, FaCode, FaStar } from "react-icons/fa";

const experience = [
    {
        company: "Tech Innovators Inc.",
        role: "Senior Creative Developer",
        period: "2023 - Present",
        description: "Leading the frontend team in building immersive web experiences for Fortune 500 clients. Spearheaded the adoption of WebGL and React Three Fiber.",
        icon: FaRocket,
        gradient: "from-blue-500 to-cyan-500"
    },
    {
        company: "Digital Dreams Studio",
        role: "Full Stack Developer",
        period: "2021 - 2023",
        description: "Developed and maintained multiple high-traffic e-commerce platforms. Optimized site performance, achieving a 40% reduction in load times.",
        icon: FaCode,
        gradient: "from-purple-500 to-pink-500"
    },
    {
        company: "Creative Solutions",
        role: "Junior Web Developer",
        period: "2019 - 2021",
        description: "Collaborated with designers to translate Figma prototypes into pixel-perfect responsive websites. Built reusable component libraries.",
        icon: FaBriefcase,
        gradient: "from-orange-500 to-red-500"
    }
];

export default function Experience() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start 0.8", "end 0.5"]
    });

    const timelineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <section
            ref={containerRef}
            className="relative bg-[#0a0a0a] py-32 px-4 md:px-12 z-20 text-white overflow-hidden"
        >
            {/* Background Gradient Mesh */}
            <div className="absolute inset-0 opacity-30">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px]" />
            </div>

            <div className="max-w-5xl mx-auto relative">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold mb-20 tracking-tight text-center md:text-left"
                >
                    Professional Journey
                </motion.h2>

                <div className="relative ml-4 md:ml-8">
                    {/* Animated Timeline Line */}
                    <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-white/10">
                        <motion.div
                            className="w-full bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500"
                            style={{ height: timelineHeight, transformOrigin: "top" }}
                        />
                    </div>

                    <div className="space-y-16 md:space-y-20">
                        {experience.map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -50, rotateY: -15 }}
                                whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{
                                    delay: index * 0.15,
                                    duration: 0.6,
                                    type: "spring",
                                    stiffness: 100
                                }}
                                className="relative pl-10 md:pl-16 group"
                            >
                                {/* Animated Timeline Dot with Pulse */}
                                <div className="absolute -left-[7px] top-6 z-10">
                                    <motion.div
                                        className={`w-4 h-4 rounded-full bg-gradient-to-br ${exp.gradient}`}
                                        animate={{
                                            scale: [1, 1.2, 1],
                                            boxShadow: [
                                                "0 0 0 0 rgba(59, 130, 246, 0.7)",
                                                "0 0 0 8px rgba(59, 130, 246, 0)",
                                                "0 0 0 0 rgba(59, 130, 246, 0)"
                                            ]
                                        }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                            ease: "easeInOut",
                                            delay: index * 0.3
                                        }}
                                    />
                                </div>

                                {/* Glassmorphism Card */}
                                <motion.div
                                    className="relative bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl overflow-hidden"
                                    whileHover={{
                                        scale: 1.02,
                                        y: -5,
                                        borderColor: "rgba(255, 255, 255, 0.2)"
                                    }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {/* Gradient Overlay */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${exp.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                                    {/* Glow Effect */}
                                    <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500" />

                                    <div className="relative z-10">
                                        {/* Icon & Period Row */}
                                        <div className="flex items-center justify-between mb-4">
                                            <motion.div
                                                className={`p-3 bg-gradient-to-br ${exp.gradient} rounded-xl`}
                                                whileHover={{ rotate: 360, scale: 1.1 }}
                                                transition={{ duration: 0.5 }}
                                            >
                                                <exp.icon className="text-2xl text-white" />
                                            </motion.div>

                                            <span className="text-sm font-mono text-blue-400 bg-blue-400/10 px-4 py-2 rounded-full border border-blue-400/20">
                                                {exp.period}
                                            </span>
                                        </div>

                                        {/* Role & Company */}
                                        <motion.h3
                                            className="text-2xl md:text-3xl font-bold mb-2 group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300"
                                        >
                                            {exp.role}
                                        </motion.h3>

                                        <h4 className="text-lg md:text-xl text-gray-400 mb-4 font-medium">
                                            {exp.company}
                                        </h4>

                                        <p className="text-gray-400 leading-relaxed">
                                            {exp.description}
                                        </p>
                                    </div>

                                    {/* Corner Accent */}
                                    <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${exp.gradient} opacity-20 blur-2xl`} />
                                </motion.div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

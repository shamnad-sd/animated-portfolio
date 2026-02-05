"use client";

import { motion } from "framer-motion";
import TextReveal from "@/components/ui/TextReveal";

const stats = [
    { label: "Years Experience", value: "5+", color: "bg-blue-500" },
    { label: "Projects Completed", value: "40+", color: "bg-purple-500" },
    { label: "Happy Clients", value: "25+", color: "bg-green-500" },
    { label: "Awards Won", value: "12", color: "bg-orange-500" },
];

export default function Achievements() {
    return (
        <section className="relative bg-[#121212] py-24 px-4 md:px-12 z-20 text-white">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.4 }}
                            className="relative overflow-hidden group bg-white/5 border border-white/10 rounded-2xl p-8 text-center hover:border-white/20 transition-all duration-300"
                        >
                            <div className={`absolute top-0 left-0 w-full h-1 ${stat.color} opacity-50 group-hover:opacity-100 transition-opacity`} />

                            <div className="flex justify-center mb-2">
                                <TextReveal text={stat.value} className="text-5xl md:text-6xl font-bold tracking-tighter" />
                            </div>
                            <p className="text-gray-400 uppercase tracking-widest text-xs md:text-sm">
                                {stat.label}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

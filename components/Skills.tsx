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
    SiGit,
    SiMongodb,
    SiPrisma,
    SiGraphql,
    SiDocker,
    SiAmazonwebservices,
    SiVercel,
    SiPython,
    SiRust
} from "react-icons/si";

// Expanded skills list for better double density
const skills = [
    { name: "React", icon: SiReact, color: "#61DAFB" },
    { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
    { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    { name: "Tailwind", icon: SiTailwindcss, color: "#38B2AC" },
    { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
    { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
    { name: "Framer", icon: SiFramer, color: "#0055FF" },
    { name: "Git", icon: SiGit, color: "#F05032" },
    { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
    { name: "Prisma", icon: SiPrisma, color: "#2D3748" },
    { name: "GraphQL", icon: SiGraphql, color: "#E10098" },
    { name: "Docker", icon: SiDocker, color: "#2496ED" },
    { name: "AWS", icon: SiAmazonwebservices, color: "#FF9900" },
    { name: "Vercel", icon: SiVercel, color: "#000000" },
    // { name: "Python", icon: SiPython, color: "#3776AB" },
    // { name: "Rust", icon: SiRust, color: "#000000" },
];

const SkillRow = ({ items, direction = "left", speed = 20 }: { items: typeof skills, direction?: "left" | "right", speed?: number }) => {
    const duplicatedSkills = [...items, ...items];

    return (
        <div className="flex overflow-hidden mask-linear-gradient mb-8">
            <motion.div
                className="flex gap-8 md:gap-12 pl-8 md:pl-12"
                animate={{
                    x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"],
                }}
                transition={{
                    x: {
                        repeat: Infinity,
                        repeatType: "loop",
                        duration: speed,
                        ease: "linear",
                    },
                }}
                style={{ width: "max-content" }}
            >
                {duplicatedSkills.map((skill, index) => (
                    <div
                        key={index}
                        className="flex flex-col items-center justify-center min-w-[100px] md:min-w-[140px] group cursor-pointer"
                    >
                        <div className="relative p-5 md:p-6 bg-white/5 rounded-2xl border border-white/5 transition-all duration-300 hover:bg-white/10 hover:border-white/20">
                            <skill.icon
                                className="text-4xl md:text-5xl transition-all duration-300 group-hover:scale-110 grayscale group-hover:grayscale-0"
                                style={{ color: skill.color }} // React Icon accepts style color, but grayscale handles the gray effect
                            />
                            {/* Force grayscale override with generic CSS if needed, but Tailwind grayscale utility is cleaner.
                                 However, we need to ensure the COLOR is applied.
                                 By default style={{color}} applies the color.
                                 grayscaleFilter makes it look gray.
                                 On hover, remove grayscale.
                             */}
                            <style jsx>{`
                                .grayscale { filter: grayscale(100%); opacity: 0.6; }
                                .group:hover .grayscale { filter: grayscale(0%); opacity: 1; }
                             `}</style>
                        </div>
                        <span className="text-gray-500 text-sm font-medium mt-3 group-hover:text-white transition-colors">
                            {skill.name}
                        </span>
                    </div>
                ))}
            </motion.div>
        </div>
    );
}

export default function Skills() {
    // Split skills or just use full list for density
    const row1 = skills.slice(0, Math.ceil(skills.length / 2));
    const row2 = skills.slice(Math.ceil(skills.length / 2));

    return (
        <section className="relative bg-[#0a0a0a] py-24 z-20 overflow-hidden" id="skills">
            <div className="max-w-7xl mx-auto px-4 md:px-12 mb-12">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold text-white tracking-tight text-center md:text-left"
                >
                    Technical Arsenal
                </motion.h2>
            </div>

            <SkillRow items={skills} direction="left" speed={25} />
            <SkillRow items={[...skills].reverse()} direction="right" speed={30} />

            {/* Gradient Masks */}
            <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10 pointer-events-none" />

        </section>
    );
}

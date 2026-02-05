"use client";

import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FaTrophy, FaUsers, FaProjectDiagram, FaMedal } from "react-icons/fa";

const stats = [
    {
        label: "Years Experience",
        value: 5,
        suffix: "+",
        color: "bg-gradient-to-br from-blue-500 to-cyan-500",
        icon: FaTrophy,
        description: "Building digital experiences"
    },
    {
        label: "Projects Completed",
        value: 40,
        suffix: "+",
        color: "bg-gradient-to-br from-purple-500 to-pink-500",
        icon: FaProjectDiagram,
        description: "Shipped to production"
    },
    {
        label: "Happy Clients",
        value: 25,
        suffix: "+",
        color: "bg-gradient-to-br from-green-500 to-emerald-500",
        icon: FaUsers,
        description: "Worldwide partnerships"
    },
    {
        label: "Awards Won",
        value: 12,
        suffix: "",
        color: "bg-gradient-to-br from-orange-500 to-red-500",
        icon: FaMedal,
        description: "Industry recognition"
    },
];

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const motionValue = useMotionValue(0);
    const springValue = useSpring(motionValue, { duration: 3000, bounce: 0 });
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        if (isInView) {
            motionValue.set(value);
        }
    }, [isInView, motionValue, value]);

    useEffect(() => {
        springValue.on("change", (latest) => {
            setDisplayValue(Math.floor(latest));
        });
    }, [springValue]);

    return (
        <div ref={ref} className="text-5xl md:text-7xl font-bold tracking-tighter">
            {displayValue}{suffix}
        </div>
    );
}

function StatCard({ stat, index }: { stat: typeof stats[0]; index: number }) {
    const [rotateX, setRotateX] = useState(0);
    const [rotateY, setRotateY] = useState(0);
    const cardRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateXValue = ((y - centerY) / centerY) * -10;
        const rotateYValue = ((x - centerX) / centerX) * 10;
        setRotateX(rotateXValue);
        setRotateY(rotateYValue);
    };

    const handleMouseLeave = () => {
        setRotateX(0);
        setRotateY(0);
    };

    return (
        <motion.div
            ref={cardRef}
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
                delay: index * 0.1,
                duration: 0.6,
                type: "spring",
                stiffness: 100
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="group relative overflow-hidden rounded-3xl"
            style={{
                perspective: "1000px",
            }}
        >
            <motion.div
                className="relative bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-10 h-full"
                animate={{
                    rotateX,
                    rotateY,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                style={{
                    transformStyle: "preserve-3d",
                }}
            >
                {/* Gradient Glow on Hover */}
                <div className={`absolute inset-0 ${stat.color} opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500`} />

                {/* Top Gradient Bar */}
                <div className={`absolute top-0 left-0 right-0 h-1 ${stat.color} opacity-60 group-hover:opacity-100 transition-opacity duration-300`} />

                {/* Icon */}
                <motion.div
                    className={`inline-flex p-4 rounded-2xl ${stat.color} mb-6`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                >
                    <stat.icon className="text-3xl md:text-4xl text-white" />
                </motion.div>

                {/* Counter */}
                <div className="mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>

                {/* Label */}
                <p className="text-gray-400 uppercase tracking-widest text-xs md:text-sm font-semibold mb-2 group-hover:text-gray-300 transition-colors">
                    {stat.label}
                </p>

                {/* Description */}
                <p className="text-gray-500 text-sm">
                    {stat.description}
                </p>

                {/* Corner Accent */}
                <div className={`absolute bottom-0 right-0 w-32 h-32 ${stat.color} opacity-10 blur-3xl group-hover:opacity-30 transition-opacity duration-500`} />

                {/* Shine Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                </div>
            </motion.div>
        </motion.div>
    );
}

export default function Achievements() {
    return (
        <section className="relative bg-[#0a0a0a] py-24 md:py-32 px-4 md:px-12 z-20 text-white overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-[150px]" />
                <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-blue-500/30 rounded-full blur-[150px]" />
            </div>

            {/* Dot Grid Pattern */}
            <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)",
                backgroundSize: "40px 40px"
            }} />

            <div className="max-w-7xl mx-auto relative">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16 md:mb-20"
                >
                    <h2 className="text-4xl md:text-6xl font-bold mb-4">
                        Achievement{" "}
                        <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
                            Highlights
                        </span>
                    </h2>
                    <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
                        Numbers that tell the story of passion, dedication, and impact
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                    {stats.map((stat, index) => (
                        <StatCard key={index} stat={stat} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}

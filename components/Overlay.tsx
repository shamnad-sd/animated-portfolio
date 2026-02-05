"use client";

import { MotionValue, motion, useTransform } from "framer-motion";

interface OverlayProps {
    scrollYProgress: MotionValue<number>;
}

export default function Overlay({ scrollYProgress }: OverlayProps) {
    // Section 1: 0% - 20%
    const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.2], [0, 1, 0]);
    const y1 = useTransform(scrollYProgress, [0, 0.2], [50, -50]);

    // Section 2: 25% - 45%
    const opacity2 = useTransform(scrollYProgress, [0.25, 0.35, 0.45], [0, 1, 0]);
    const y2 = useTransform(scrollYProgress, [0.25, 0.45], [50, -50]);

    // Section 3: 55% - 75%
    const opacity3 = useTransform(scrollYProgress, [0.55, 0.65, 0.75], [0, 1, 0]);
    const y3 = useTransform(scrollYProgress, [0.55, 0.75], [50, -50]);

    return (
        <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-center items-center text-white mix-blend-difference">
            {/* Section 1 */}
            <motion.div
                style={{ opacity: opacity1, y: y1 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center"
            >
                <h1 className="text-6xl md:text-8xl font-bold tracking-tighter">SHAMNAD.</h1>
                <p className="text-xl md:text-2xl mt-4 text-gray-300">FULL STACK DEVELOPER.</p>
            </motion.div>

            {/* Section 2 */}
            <motion.div
                style={{ opacity: opacity2, y: y2 }}
                className="absolute top-1/2 left-10 md:left-24 -translate-y-1/2 max-w-lg"
            >
                <h2 className="text-5xl md:text-7xl font-bold leading-tight">
                    I build digital <br />
                    <span className="text-blue-400">experiences.</span>
                </h2>
            </motion.div>

            {/* Section 3 */}
            <motion.div
                style={{ opacity: opacity3, y: y3 }}
                className="absolute top-1/2 right-10 md:right-24 -translate-y-1/2 text-right max-w-lg"
            >
                <h2 className="text-5xl md:text-7xl font-bold leading-tight">
                    Bridging design <br />
                    and <span className="text-purple-400">engineering.</span>
                </h2>
            </motion.div>
        </div>
    );
}

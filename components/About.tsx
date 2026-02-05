"use client";

import { motion } from "framer-motion";
import TextReveal from "@/components/ui/TextReveal";

export default function About() {
    return (
        <section className="relative bg-[#121212] py-32 px-4 md:px-12 z-20 overflow-hidden text-white" id="about">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                {/* Left Col - Headline */}
                <div>
                    <TextReveal text="Crafting digital masterpieces." className="text-4xl md:text-6xl font-bold leading-tight tracking-tight mb-8" />
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-1 w-24 bg-blue-500 origin-left"
                    />
                </div>

                {/* Right Col - Bio */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-lg text-gray-400 space-y-6"
                >
                    <p>
                        I am a multidisciplinary creative developer with a passion for bridging the gap between design and engineering. With over 5 years of experience, I specialize in building immersive web experiences that not only look stunning but perform flawlessly.
                    </p>
                    <p>
                        My approach is rooted in a deep understanding of user interaction and visual storytelling. I believe that the best websites are the ones that feel alive—responding to every scroll, click, and hover.
                    </p>
                    <p>
                        When I&apos;m not coding, you can find me exploring new design trends, experimenting with 3D graphics, or contributing to the open-source community.
                    </p>
                </motion.div>

            </div>
        </section>
    );
}

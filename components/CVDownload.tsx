"use client";

import { motion } from "framer-motion";
import { FiDownload } from "react-icons/fi";

export default function CVDownload() {
    return (
        <section className="relative bg-[#0a0a0a] py-20 px-4 z-20 text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
                    Interested in my profile?
                </h2>

                <a
                    href="/resume.pdf"
                    download="My_Resume.pdf"
                    className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:scale-105 hover:bg-gray-200 transition-transform duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                >
                    <FiDownload className="text-xl" />
                    Download CV
                </a>
            </motion.div>
        </section>
    );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import Overlay from "./Overlay";

const FRAME_COUNT = 75;

export default function ScrollyCanvas() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loadingProgress, setLoadingProgress] = useState(0);

    // Bind scroll to frames
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const currentIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

    // Preload images
    useEffect(() => {
        let loadedCount = 0;
        const imgs: HTMLImageElement[] = [];

        const loadImages = async () => {
            for (let i = 0; i < FRAME_COUNT; i++) {
                const img = new Image();
                // Generates filenames like 0000.png, 0001.png
                const filename = `/sequence/${i.toString().padStart(4, "0")}.png`;
                img.src = filename;

                await new Promise((resolve, reject) => {
                    img.onload = () => {
                        loadedCount++;
                        setLoadingProgress(Math.round((loadedCount / FRAME_COUNT) * 100));
                        resolve(null);
                    };
                    img.onerror = reject;
                });
                imgs.push(img);
            }
            setImages(imgs);
        };

        loadImages();
    }, []);

    // Render Logic
    const render = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || images.length === 0) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Use floor to get integer frame
        let frameIndex = Math.floor(index);
        if (frameIndex < 0) frameIndex = 0;
        if (frameIndex >= images.length) frameIndex = images.length - 1;

        const img = images[frameIndex];
        if (!img) return;

        // Object-fit: cover logic
        const cw = canvas.width;
        const ch = canvas.height;
        const iw = img.width;
        const ih = img.height;

        const ratio = Math.max(cw / iw, ch / ih);
        const centerShift_x = (cw - iw * ratio) / 2;
        const centerShift_y = (ch - ih * ratio) / 2;

        ctx.clearRect(0, 0, cw, ch);
        ctx.drawImage(
            img,
            0,
            0,
            iw,
            ih,
            centerShift_x,
            centerShift_y,
            iw * ratio,
            ih * ratio
        );
    };

    // Resize handler
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
                // Redraw current frame on resize
                render(currentIndex.get());
            }
        };
        window.addEventListener("resize", handleResize);
        handleResize(); // Initial size

        return () => window.removeEventListener("resize", handleResize);
    }, [images]);

    // Scroll Listener
    useMotionValueEvent(currentIndex, "change", (latest) => {
        render(latest);
    });

    // Initial draw when ready
    useEffect(() => {
        if (images.length > 0) {
            render(0);
        }
    }, [images]);

    return (
        <div ref={containerRef} className="relative h-[500vh] bg-[#121212]">
            {loadingProgress < 100 && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#121212] text-white">
                    <div className="text-center">
                        <div className="text-4xl font-bold mb-4">{loadingProgress}%</div>
                        <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-blue-500 transition-all duration-100 ease-out"
                                style={{ width: `${loadingProgress}%` }}
                            />
                        </div>
                    </div>
                </div>
            )}

            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas ref={canvasRef} className="block w-full h-full" />
                <Overlay scrollYProgress={scrollYProgress} />
            </div>
        </div>
    );
}

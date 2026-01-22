"use client"
import React, { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import Image from "next/image"

export default function HorizontalScrollSection() {
    const sectionRef = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    })

    /* ---------------- MOTION ---------------- */
    // Cards move fully until LAST card is visible
    const cardsX = useTransform(
        scrollYProgress,
        [0.25, 1],
        ["0%", "-90%"]
    )
    // Text moves SAME direction, faster → exits earlier
    const textX = useTransform(
        scrollYProgress,
        [0.25, 0.6],
        ["0%", "-85%"]
    )
    const textOpacity = useTransform(
        scrollYProgress,
        [0.25, 0.5],
        [1, 0]
    )

    const images = [
        { src: "/s1.png", alt: "Workspace 1" },
        { src: "/s2.png", alt: "Workspace 2" },
        { src: "/s3.png", alt: "Workspace 3" },
        { src: "/s4.png", alt: "Workspace 4" },
    ]

    return (
        <section
            ref={sectionRef}
            className="relative h-[420vh] bg-secondary"
        >
            <div className="sticky top-0 h-screen overflow-hidden flex items-center">
                <div className="flex w-full">
                    {/* Text Block */}
                    <motion.div
                        style={{ x: textX, opacity: textOpacity }}
                        className="
                            block
                            w-[45%] md:w-[35%] lg:w-[26%]
                            pl-[8vw] md:pl-[15vw] lg:pl-[30vw]
                            pr-[4vw] md:pr-[3vw] lg:pr-[2vw]
                            flex-shrink-0
                        "
                    >
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-foreground font-main leading-tight">
                            Experience the Innovation Workspace
                        </h2>
                    </motion.div>

                    {/* IMAGES - Responsive */}
                    <motion.div
                        style={{ x: cardsX }}
                        className="
                            flex gap-4 md:gap-6 lg:gap-10
                            pl-[10vw] md:pl-[15vw] lg:pl-[20vw]
                            pr-[20vw]
                        "
                    >
                        {images.map((image, index) => (
                            <div
                                key={index}
                                className="
                                    h-[400px] w-[300px]
                                    sm:h-[450px] sm:w-[400px]
                                    md:h-[500px] md:w-[600px]
                                    lg:h-[600px] lg:w-[900px]
                                    flex-shrink-0
                                    rounded-xl
                                    overflow-hidden
                                    relative
                                    bg-[#f0f0f0]
                                "
                            >
                                <Image
                                    src={image.src}
                                    alt={image.alt}
                                    fill
                                    className="object-contain"
                                    sizes="(max-width: 640px) 300px, (max-width: 768px) 400px, (max-width: 1024px) 600px, 900px"
                                />
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
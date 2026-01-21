"use client"
import React, { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"

export default function HorizontalScrollSection() {
    const sectionRef = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"], // Changed from ["start start", "end start"]
    })

    /* ---------------- MOTION ---------------- */
    // Cards move fully until LAST card is visible
    const cardsX = useTransform(
        scrollYProgress,
        [0.25, 1], // Changed from [0.1, 1] - starts later
        ["0%", "-90%"]
    )
    // Text moves SAME direction, faster → exits earlier
    const textX = useTransform(
        scrollYProgress,
        [0.25, 0.6], // Changed from [0, 0.45]
        ["0%", "-85%"]
    )
    const textOpacity = useTransform(
        scrollYProgress,
        [0.25, 0.5], // Changed from [0, 0.3]
        [1, 0]
    )

    return (
        <section
            ref={sectionRef}
            className="relative h-[420vh] bg-secondary"
        >
            <div className="sticky top-0 h-screen overflow-hidden flex items-center"> {/* Changed back to items-center */}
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

                    {/* CARDS - Responsive */}
                    <motion.div
                        style={{ x: cardsX }}
                        className="
                            flex gap-4 md:gap-6 lg:gap-10
                            pl-[10vw] md:pl-[15vw] lg:pl-[20vw]
                            pr-[20vw]
                        "
                    >
                        {[1, 2, 3, 4, 5].map((item) => (
                            <div
                                key={item}
                                className="
                                    h-[400px] w-[300px]
                                    sm:h-[450px] sm:w-[400px]
                                    md:h-[500px] md:w-[600px]
                                    lg:h-[600px] lg:w-[900px]
                                    flex-shrink-0
                                    rounded-xl
                                    bg-neutral-800
                                    text-white
                                    flex
                                    items-center
                                    justify-center
                                    text-2xl md:text-3xl
                                "
                            >
                                Card {item}
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
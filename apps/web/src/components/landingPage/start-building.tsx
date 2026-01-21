"use client"

import React from "react"
import Image from "next/image"
import { motion } from "motion/react";
function StartBuilding() {
    return (
        <section className="relative w-full bg-secondary py-20 overflow-hidden">
            <motion.div
                className="relative mx-auto max-w-6xl px-6"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                    duration: 0.8,
                    ease: "easeOut",
                }}
                viewport={{ once: true, amount: 0.3 }}
            >
                <h2 className="mb-8 text-2xl md:text-3xl font-medium text-foreground font-main">
                    Start building with Kanvas today
                </h2>

                <div className="relative overflow-hidden">
                    <Image
                        src="/landin.png"
                        alt="Start building with Kanvas today"
                        width={1200}
                        height={600}
                        className="w-full h-auto"
                        priority
                    />
                </div>
            </motion.div>
        </section>
    )
}

export default StartBuilding

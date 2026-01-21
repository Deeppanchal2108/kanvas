"use client";
import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import {
    Sparkles,
    Brain,
    Headphones,
    Video,
    Layers2,
    Wand2,
} from "lucide-react";

const ICONS = {
    sparkles: Sparkles,
    brain: Brain,
    headphones: Headphones,
    video: Video,
    layers: Layers2,
    wand: Wand2,
} as const;

type IconName = keyof typeof ICONS;

interface InfoSectionProps {
    tag: string;
    icon: IconName;
    title: string;
    text: string;
    image: string;
}

function InfoSection({ tag, icon, title, text, image }: InfoSectionProps) {
    const Icon = ICONS[icon];

    return (
        <section className="w-full bg-secondary py-16 md:py-24 font-main">
            <div className="mx-auto max-w-5xl px-6">
                <motion.div
                    className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-24"
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {/* Text Content */}
                    <div className="flex flex-col justify-start ">
                        <div className="mb-3 inline-flex items-center gap-2 text-muted-foreground">
                            <Icon className="h-5 w-5 md:h-6 md:w-6" />
                            <span className="text-sm md:text-base font-medium">{tag}</span>
                        </div>
                        <h2 className="mb-3 md:mb-4 text-2xl md:text-3xl lg:text-4xl font-semibold text-foreground leading-tight">
                            {title}
                        </h2>
                        <p className="text-base md:text-[17px] text-muted-foreground/90 leading-relaxed">
                            {text}
                        </p>
                    </div>

                    {/* Image */}
                    <div className="w-full">
                        <Image
                            src={image}
                            alt={title}
                            width={600}
                            height={400}
                            className="w-full rounded-2xl md:rounded-[28px] object-cover shadow-lg"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

export default InfoSection;
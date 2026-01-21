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

/* ✅ icon map lives INSIDE client component */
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
    icon: IconName; // ✅ string, not a component
    title: string;
    text: string;
    image: string;
}

function InfoSection({ tag, icon, title, text, image }: InfoSectionProps) {
    const Icon = ICONS[icon];

    return (
        <section className="w-full bg-secondary py-24 font-main">
            <div className="mx-auto max-w-5xl px-6">
                <motion.div
                    className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-24"
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    viewport={{ once: true, margin: "-100px" }}
                >
                   
                    <div className="flex flex-col pt-4">
                        <div className="mb-1 inline-flex items-center gap-2 text-muted-foreground">
                            <Icon className="h-6 w-6" />
                            <span className="text-lg font-medium">{tag}</span>
                        </div>

                        <h2 className="mb-1 text-xl md:text-3xl font-medium text-foreground">
                            {title}
                        </h2>

                        <p className="max-w-xl text-[17px] text-muted-foreground/90">
                            {text}
                        </p>
                    </div>

                    <div className="hidden lg:block">
                        <Image
                            src={image}
                            alt={title}
                            width={600}
                            height={400}
                            className="w-full rounded-[28px] object-cover"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

export default InfoSection;

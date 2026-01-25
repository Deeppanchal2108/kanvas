"use client";

import { motion } from "motion/react";

export default function VideoDialog() {
    return (
        <section className="relative -mt-40 pb-24 px-4">
            <motion.video
                src="https://res.cloudinary.com/dvkwkghmy/video/upload/v1769343807/InShot_20260125_165009326_psj54s.mp4"
                autoPlay
                muted
                loop
                controls
                playsInline
                className="mx-auto w-full max-w-5xl rounded-2xl shadow-2xl object-cover"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: true, margin: "-100px" }}
            />
        </section>
    );
}

"use client";

import React from "react";
import { motion } from "motion/react";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

const questions = [
    {
        q: "How does Kanvas work internally?",
        a: "Kanvas is built on top of the HTML Canvas API. Every action such as drawing, moving, resizing, or editing is converted into a structured event. These events are rendered locally on the canvas and synced in real time across collaborators using WebSockets. The canvas itself is stateless, making re-rendering fast and scalable.",
    },
    {
        q: "Why does Kanvas use the HTML Canvas API instead of SVG?",
        a: "Canvas provides pixel-level control and significantly better performance for free-hand drawing, real-time updates, and complex scenes. SVG is ideal for static or small graphics, but Canvas is more suitable for collaborative, high-frequency rendering workflows like Kanvas.",
    },
    {
        q: "How does real-time collaboration work?",
        a: "Kanvas uses WebSockets to broadcast drawing events in real time. Whenever a user performs an action, the event is sent to the server and immediately shared with other connected clients. Each client independently renders the same event, ensuring low latency and consistent state across users.",
    },
    {
        q: "Why do I need to provide my Gemini API key?",
        a: "Kanvas uses Google Gemini to understand natural language instructions and translate them into drawing actions on the canvas. By using your own Gemini API key, you retain full control over usage, limits, and billing. Kanvas does not store or reuse your key beyond processing your requests.",
    },
    {
        q: "How safe is my Gemini API key?",
        a: "Your Gemini API key is encrypted before storage and is never exposed to the frontend. Only a masked identifier is stored for reference. The full key is decrypted only at runtime in a secure backend environment. Kanvas cannot view, export, or misuse your key.",
    },
    {
        q: "Does Kanvas store my drawings as images?",
        a: "No. Kanvas stores drawings as structured events rather than images. This allows infinite zoom without quality loss, efficient undo/redo, lightweight storage, and faster synchronization. Images are generated only when you export your work.",
    },
    {
        q: "Can I use Kanvas without AI features?",
        a: "Yes. All core features including drawing, collaboration, and sharing work without enabling AI. AI features are completely optional and can be enabled at any time.",
    },
    {
        q: "Will Kanvas add more tools and features?",
        a: "Yes. Kanvas is actively evolving with plans for more advanced drawing tools, improved AI assistance, enhanced collaboration controls, and better export options without breaking existing canvases.",
    },
];

const container = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
        },
    },
};

const item = {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0 },
};

export default function Questions() {
    return (
        <motion.section
            className="mt-16 px-6 md:px-12 lg:px-24"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
        >
            <h2 className="text-4xl md:text-6xl font-bold mb-12 text-center font-main">
                Questions
            </h2>

            <Accordion
                type="single"
                collapsible
                className="w-full max-w-3xl mx-auto font-main"
            >
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                >
                    {questions.map((itemData, i) => (
                        <motion.div key={i} variants={item}>
                            <AccordionItem
                                value={`item-${i}`}
                                className="border-b border-gray-800 py-3"
                            >
                                <AccordionTrigger className="text-lg md:text-xl font-normal hover:no-underline text-left">
                                    {itemData.q}
                                </AccordionTrigger>
                                <AccordionContent className="text-gray-400 text-base md:text-lg pt-4">
                                    {itemData.a}
                                </AccordionContent>
                            </AccordionItem>
                        </motion.div>
                    ))}
                </motion.div>
            </Accordion>
        </motion.section>
    );
}

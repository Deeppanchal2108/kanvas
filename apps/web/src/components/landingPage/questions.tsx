"use client";

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import React from "react";
import { motion } from "motion/react";

function Questions() {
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
                {/* 1 */}
                <AccordionItem value="item-1" className="border-b border-gray-800 py-3">
                    <AccordionTrigger className="text-lg md:text-xl font-normal hover:no-underline text-left">
                        How does Kanvas work internally?
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-400 text-base md:text-lg pt-4">
                        Kanvas is built on top of the HTML Canvas API. Every action such as
                        drawing, moving, resizing, or editing is converted into a structured
                        event. These events are rendered locally on the canvas and synced in
                        real time across collaborators using WebSockets. The canvas itself is
                        stateless, making re-rendering fast and scalable.
                    </AccordionContent>
                </AccordionItem>

                {/* 2 */}
                <AccordionItem value="item-2" className="border-b border-gray-800 py-3">
                    <AccordionTrigger className="text-lg md:text-xl font-normal hover:no-underline text-left">
                        Why does Kanvas use the HTML Canvas API instead of SVG?
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-400 text-base md:text-lg pt-4">
                        Canvas provides pixel-level control and significantly better
                        performance for free-hand drawing, real-time updates, and complex
                        scenes. SVG is ideal for static or small graphics, but Canvas is more
                        suitable for collaborative, high-frequency rendering workflows like
                        Kanvas.
                    </AccordionContent>
                </AccordionItem>

                {/* 3 */}
                <AccordionItem value="item-3" className="border-b border-gray-800 py-3">
                    <AccordionTrigger className="text-lg md:text-xl font-normal hover:no-underline text-left">
                        How does real-time collaboration work?
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-400 text-base md:text-lg pt-4">
                        Kanvas uses WebSockets to broadcast drawing events in real time.
                        Whenever a user performs an action, the event is sent to the server
                        and immediately shared with other connected clients. Each client
                        independently renders the same event, ensuring low latency and
                        consistent state across users.
                    </AccordionContent>
                </AccordionItem>

                {/* 4 */}
                <AccordionItem value="item-4" className="border-b border-gray-800 py-3">
                    <AccordionTrigger className="text-lg md:text-xl font-normal hover:no-underline text-left">
                        Why do I need to provide my Gemini API key?
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-400 text-base md:text-lg pt-4">
                        Kanvas uses Google Gemini to understand natural language instructions
                        and translate them into drawing actions on the canvas.

                        By using your own Gemini API key, you retain full control over usage,
                        limits, and billing. Kanvas does not store or reuse your key beyond
                        processing your requests.

                    </AccordionContent>
                </AccordionItem>

                {/* 5 */}
                <AccordionItem value="item-5" className="border-b border-gray-800 py-3">
                    <AccordionTrigger className="text-lg md:text-xl font-normal hover:no-underline text-left">
                        How safe is my Gemini API key?
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-400 text-base md:text-lg pt-4">
                        Your Gemini API key is encrypted before storage and is never exposed
                        to the frontend. Only a masked identifier is stored for reference.
                        The full key is decrypted only at runtime in a secure backend
                        environment. Kanvas cannot view, export, or misuse your key.
                    </AccordionContent>
                </AccordionItem>

                {/* 6 */}
                <AccordionItem value="item-6" className="border-b border-gray-800 py-3">
                    <AccordionTrigger className="text-lg md:text-xl font-normal hover:no-underline text-left">
                        Does Kanvas store my drawings as images?
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-400 text-base md:text-lg pt-4">
                        No. Kanvas stores drawings as structured events rather than images.
                        This allows infinite zoom without quality loss, efficient undo/redo,
                        lightweight storage, and faster synchronization. Images are generated
                        only when you export your work.
                    </AccordionContent>
                </AccordionItem>

                {/* 7 */}
                <AccordionItem value="item-7" className="border-b border-gray-800 py-3">
                    <AccordionTrigger className="text-lg md:text-xl font-normal hover:no-underline text-left">
                        Can I use Kanvas without AI features?
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-400 text-base md:text-lg pt-4">
                        Yes. All core features including drawing, collaboration, and sharing
                        work without enabling AI. AI features are completely optional and
                        can be enabled at any time.
                    </AccordionContent>
                </AccordionItem>

                {/* 8 */}
                <AccordionItem value="item-8" className="border-b border-gray-800 py-3">
                    <AccordionTrigger className="text-lg md:text-xl font-normal hover:no-underline text-left">
                        Will Kanvas add more tools and features?
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-400 text-base md:text-lg pt-4">
                        Yes. Kanvas is actively evolving with plans for more advanced drawing
                        tools, improved AI assistance, enhanced collaboration controls, and
                        better export options all without breaking existing canvases.
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </motion.section>
    );
}

export default Questions;

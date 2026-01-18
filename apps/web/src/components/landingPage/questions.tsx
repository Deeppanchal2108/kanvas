import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import React from 'react'
import { Plus } from 'lucide-react'

function Questions() {
    return (
        <div className="mt-16 px-6 md:px-12 lg:px-24">
            <h2 className="text-4xl md:text-6xl font-bold mb-12 text-center font-outfit">
                Questions
            </h2>
            <Accordion type="single" collapsible className="w-full max-w-3xl mx-auto font-outfit" >
                <AccordionItem value="item-1" className="border-b border-gray-800 py-3">
                    <AccordionTrigger className="text-lg md:text-xl font-normal hover:no-underline text-left">
                        <span>How do image credits work?</span>
                        
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-400 text-base md:text-lg pt-4">
                        Image credits are consumed each time you generate an image. Different models and resolutions may use different amounts of credits. You can purchase additional credits as needed.
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-2" className="border-b border-gray-800 py-3">
                    <AccordionTrigger className="text-lg md:text-xl font-normal hover:no-underline text-left">
                        <span>What happens if I run out of credits?</span>
                        
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-400 text-base md:text-lg pt-4">
                        When you run out of credits, you won't be able to generate new images until you purchase more. Your account and previous generations remain accessible.
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-3" className="border-b border-gray-800 py-3">
                    <AccordionTrigger className="text-lg md:text-xl font-normal hover:no-underline text-left">
                        <span>How should I write prompts?</span>
                        
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-400 text-base md:text-lg pt-4">
                        Be specific and descriptive. Include details about style, lighting, composition, and subject matter. Experiment with different phrasings to get the best results.
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-4" className="border-b border-gray-800 py-3">
                    <AccordionTrigger className="text-lg md:text-xl font-normal hover:no-underline text-left">
                        <span>What resolution and format are images exported in?</span>
                        
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-400 text-base md:text-lg pt-4">
                        Images are typically exported in PNG format at various resolutions depending on your selected settings, ranging from 512x512 to 1024x1024 or higher.
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-5" className="border-b border-gray-800 py-3">
                    <AccordionTrigger className="text-lg md:text-xl font-normal hover:no-underline text-left">
                        <span>Can I use the images for commercial work?</span>
                        
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-400 text-base md:text-lg pt-4">
                        Usage rights depend on your subscription plan. Check your plan details for specific commercial usage terms and restrictions.
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-6" className="border-b border-gray-800 py-3">
                    <AccordionTrigger className="text-lg md:text-xl font-normal hover:no-underline text-left">
                        <span>Will you add more styles in the future?</span>
                        
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-400 text-base md:text-lg pt-4">
                        Yes! We regularly update our platform with new styles, models, and features based on user feedback and technological advances.
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-7" className="border-b border-gray-800 py-3">
                    <AccordionTrigger className="text-lg md:text-xl font-normal hover:no-underline text-left">
                        <span>Do I need design experience?</span>
                        
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-400 text-base md:text-lg pt-4">
                        No design experience is required. Our AI handles the technical aspects, so you can focus on describing what you want to create.
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    )
}

export default Questions
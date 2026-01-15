
import React from "react"
import { Sparkles, Brain, Headphones,  Video, Layers2, Wand2, LucideIcon } from "lucide-react"
import Image from "next/image"
interface InfoSectionProps {
    tag: string
    icon: LucideIcon
    title: string
    text: string
    image: string
}


function InfoSection({ tag, icon: Icon, title, text, image }: InfoSectionProps) {
    return (
        <section className="w-full bg-secondary py-24 font-outfit">
            <div className="mx-auto max-w-5xl px-6">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-24">

                    <div className="flex flex-col pt-4">
                        <div className="mb-1 inline-flex items-center gap-2 text-muted-foreground">
                            <Icon className="h-6 w-6" />
                            <span className="text-lg font-medium">{tag}</span>
                        </div>

                        <h2 className="mb-1 text-xl md:text-3xl font-medium  text-foreground/80">
                            {title}
                        </h2>

                        <p className="max-w-xl text-[17px]  text-muted-foreground/90">
                            {text}
                        </p>
                    </div>

                    <div className="hidden lg:block">
                        <Image
                            src={image}
                            alt={title}
                            width={1000}
                            height={600}
                            className="w-full rounded-[28px] object-cover"
                        />
                    </div>

                </div>
            </div>
        </section>
    )
}



export default InfoSection
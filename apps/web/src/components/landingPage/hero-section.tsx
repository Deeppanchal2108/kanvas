import React from 'react'

import Link from 'next/link'

import { cn } from "@/lib/utils"
import { GridPattern } from '../ui/grid-pattern'
import { Layers2 } from 'lucide-react'

import { Button } from "@/components/ui/button"

import VideoDialog from './video-dialog'
const FILLED_SQUARES: [number, number][] = [

    [8, 0], [10, 0], [28, 0], [32, 0],



    [20, 5], [36, 5], [74, 5],

    [16, 6], [60, 6], [22, 6], [9, 6], [28, 6],

    [3, 7], [7, 7], [98, 7], [46, 7], [55, 7],


    [9, 9], [43, 9], [22, 9], [48, 9], [26, 9],


    [1, 11], [6, 11], [41, 11], [16, 11], [29, 11], [46, 11],


    [4, 12], [9, 12], [14, 12], [39, 12], [49, 12], [22, 12],
]

function GridPatternLinearGradient() {
    return (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            <GridPattern
                width={30}
                height={30}
                x={-1}
                y={-1}
                squares={FILLED_SQUARES}
                className={cn(
                    "pointer-events-none",
                    "[mask-image:linear-gradient(to_bottom,white_0%,white_50%,transparent_85%)]"
                )}
            />
        </div>
    )
}



function HeroSection() {
    return (
        <div className="relative h-[500px] w-full overflow-hidden bg-secondary">

            <GridPatternLinearGradient />

            <nav className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-8 pt-6">
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center">
                        <Layers2 className="w-5 h-5 text-white" />
                    </div>
                </Link>

                <div className="flex items-center gap-8 font-main">
                    <Link
                        href="/pricing"
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                        Pricing
                    </Link>

                  
                    <Link
                        href="/case-studies"
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                        Case studies
                    </Link>

                    <Link
                        href="/sign-up"
                        className="text-sm text-foreground transition-colors flex items-center gap-2 "
                    >
                        <Button className='bg-[#46494d]/90 text-foreground hover:bg-[#46494d]/90 '  >
                            <span>→</span> Get started
                        </Button>
                    </Link>
                </div>
            </nav>

            {/* Hero Content */}
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 font-main">
                <h1 className="text-5xl md:text-6xl font-semibold text-center mb-2 text-white">
                    Kanvas
                </h1>
                <p className="text-xl md:text-2xl text-center text-muted-foreground max-w-3xl">
                    Because whiteboards deserved the internet
                </p>
            </div>
        </div>
    )
}

export default HeroSection
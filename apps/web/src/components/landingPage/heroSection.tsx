import React from 'react'

import Link from 'next/link'

import { cn } from "@/lib/utils"
import { GridPattern } from '../ui/grid-pattern'
import { Layers2 } from 'lucide-react'

import VideoDialog from './videoDialog'
const FILLED_SQUARES: [number, number][] = [
    
[8, 0], [10, 0], [28, 0], [32, 0],

    

     [20, 5], [36, 5], [74, 5],

     [16, 6], [60, 6], [22, 6], [9, 6], [28, 6],

    [3, 7], [7, 7], [98, 7], [46, 7], [55, 7],


    [9, 9], [43, 9], [22, 9], [48, 9],  [26, 9],

    
    [1, 11], [6, 11], [41, 11], [16, 11], [29, 11], [46, 11],

    
    [4, 12], [9, 12], [14, 12], [39, 12], [49, 12], [22, 12],
]


export function GridPatternLinearGradient() {
    return (
        <div className=" relative flex size-full items-center justify-center overflow-hidden rounded-lg border p-20">
            <GridPattern
                width={30}
                height={30}
                x={-1}
                squares={FILLED_SQUARES}
                y={-1}
                className={cn(
                    "[mask-image:linear-gradient(to_bottom,white_0%,white_50%,transparent_85%)]"
                )}

            />
        </div>
    )
}



function HeroSection() {
  return (

      
      <div className='relative h-[500px] w-full overflow-hidden bg-secondary'>
        
          <GridPatternLinearGradient />

          <nav className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-8 pt-6">
         
              <Link href="/" className="flex items-center gap-2 group">
                  <div className="w-8 h-8 rounded-lg  flex items-center justify-center ">
                      <Layers2 className="w-5 h-5 text-white" />
                  </div>
                  
              </Link>
              
              <div className="flex items-center gap-8 font-outfit">
                  <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      Pricing
                  </Link>
                  <Link href="/docs" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      Explore documentation
                  </Link>
                  <Link href="/case-studies" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      Case studies
                  </Link>
                  <Link href="/get-started" className="text-sm text-foreground hover:text-muted-foreground transition-colors flex items-center gap-2">
                      <span>→</span> Get started
                  </Link>
              </div>
          </nav>

          <div className="absolute inset-0 flex flex-col items-center justify-center z-10 px-4 font-outfit">
              <h1 className="text-5xl md:text-6xl font-semibold text-center mb-2 text-white
               bg-clip-text  ">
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

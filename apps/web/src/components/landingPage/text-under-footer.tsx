import React from 'react'
import { GrainFadeText } from '../ui/text-hover-effect'

function TextUnderFooter() {
    return (
        <div className="w-full overflow-hidden md:mt-[-60px]  ">
            <div className="w-full mx-auto ">
                <div className="transform translate-y-[40%] hover:translate-y-[30%] transition-transform duration-500 ease-in-out">
                    <div className="text-center font-bold bg-gradient-to-b from-gray-800 via-gray-600 to-transparent bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(255,255,255,0.5)]">
                        <GrainFadeText
                            text="wandr"
                            fadeStop={72}
                            grainBaseOpacity={0.22}
                            grainHoverOpacity={0.6}
                            className=" leading-[0.8] tracking-tight"
                        />


                    </div>
                </div>
            </div>
        </div>
    )
}

export default TextUnderFooter
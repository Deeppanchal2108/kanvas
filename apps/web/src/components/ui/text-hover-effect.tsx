"use client"
import { useRef, useEffect, useState, useId } from "react"
import { motion, useAnimation } from "motion/react"
import { cn } from "@/lib/utils"

export const TextHoverEffect = ({
    text,
    duration = 0.3,
}: {
    text: string
    duration?: number
}) => {
    const svgRef = useRef<SVGSVGElement>(null)
    const [cursor, setCursor] = useState({ x: 0, y: 0 })
    const [hovered, setHovered] = useState(false)
    const [maskPosition, setMaskPosition] = useState({ cx: "50%", cy: "50%" })

    useEffect(() => {
        if (svgRef.current && cursor.x !== null && cursor.y !== null) {
            const svgRect = svgRef.current.getBoundingClientRect()
            const cxPercentage = ((cursor.x - svgRect.left) / svgRect.width) * 100
            const cyPercentage = ((cursor.y - svgRect.top) / svgRect.height) * 100
            setMaskPosition({
                cx: `${cxPercentage}%`,
                cy: `${cyPercentage}%`,
            })
        }
    }, [cursor])

    return (
        <div className="relative overflow-hidden">
            <svg
                ref={svgRef}
                width="100%"
                height="100%"
                viewBox="0 0 300 100"
                xmlns="http://www.w3.org/2000/svg"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
                className="select-none cursor-pointer"
            >
                <defs>
                    {/* Enhanced gradient with more vibrant colors */}
                    <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ff006e" />
                        <stop offset="20%" stopColor="#fb5607" />
                        <stop offset="40%" stopColor="#ffbe0b" />
                        <stop offset="60%" stopColor="#8338ec" />
                        <stop offset="80%" stopColor="#3a86ff" />
                        <stop offset="100%" stopColor="#06ffa5" />
                    </linearGradient>

                    {/* Animated reveal mask */}
                    <motion.radialGradient
                        id="revealMask"
                        gradientUnits="userSpaceOnUse"
                        r={hovered ? "30%" : "0%"}
                        initial={{ cx: "50%", cy: "50%" }}
                        animate={maskPosition}
                        transition={{ duration, ease: "easeOut" }}
                    >
                        <stop offset="0%" stopColor="white" />
                        <stop offset="70%" stopColor="white" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="black" />
                    </motion.radialGradient>

                    <mask id="textMask">
                        <rect x="0" y="0" width="100%" height="100%" fill="url(#revealMask)" />
                    </mask>

                    {/* Glow filter */}
                    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* Base stroke text */}
                <motion.text
                    x="50%"
                    y="50%"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    strokeWidth="0.5"
                    className="fill-transparent stroke-neutral-300/60 font-sans text-7xl font-black dark:stroke-neutral-600/60"
                    initial={{ strokeDashoffset: 1000, strokeDasharray: 1000 }}
                    animate={{
                        strokeDashoffset: 0,
                        strokeDasharray: 1000,
                    }}
                    transition={{
                        duration: 2,
                        ease: "easeInOut",
                    }}
                >
                    {text}
                </motion.text>

                {/* Gradient fill text with reveal effect */}
                <motion.text
                    x="50%"
                    y="50%"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="url(#textGradient)"
                    mask="url(#textMask)"
                    filter={hovered ? "url(#glow)" : "none"}
                    className="font-sans text-7xl font-black"
                    animate={{
                        scale: hovered ? 1.02 : 1,
                    }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                >
                    {text}
                </motion.text>

                {/* Background glow effect */}
                {hovered && (
                    <motion.circle
                        cx={maskPosition.cx}
                        cy={maskPosition.cy}
                        r="15%"
                        fill="url(#textGradient)"
                        opacity="0.1"
                        initial={{ r: "0%" }}
                        animate={{ r: "25%" }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                    />
                )}
            </svg>
        </div>
    )
}
export function GrainFadeText({
    text = "clutch",
    className = "text-7xl",
    fadeStop = 65,
    grainBaseOpacity = 0.15,
    grainHoverOpacity = 0.7,
}: {
    text?: string
    className?: string
    fadeStop?: number
    grainBaseOpacity?: number
    grainHoverOpacity?: number
}) {
    const id = useId().replace(/:/g, "-")
    const [isHovered, setIsHovered] = useState(false)

    return (
        <div
            className={cn(
                "group relative select-none cursor-pointer transition-all duration-500",
                "text-neutral-400/80 hover:text-neutral-900 dark:text-neutral-500/70 dark:hover:text-neutral-100"
            )}
            aria-label={text}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <svg
                viewBox="0 0 1600 400"
                xmlns="http://www.w3.org/2000/svg"
                className={cn("w-full h-full", className)} // Γ£à you size the *SVG*, not the <text>
            >
                <defs>
                    <text
                        id={`t-${id}`}
                        x="50%"
                        y="55%"
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
                        fontWeight={700}
                        fontSize="320" // Γ£à fixed size inside viewBox coordinates
                    >
                        {text}
                    </text>

                    <linearGradient id={`fade-${id}`} x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="white" />
                        <stop offset={`${fadeStop - 10}%`} stopColor="white" />
                        <stop offset={`${fadeStop}%`} stopColor="white" stopOpacity="0.9" />
                        <stop offset="90%" stopColor="white" stopOpacity="0.1" />
                        <stop offset="100%" stopColor="black" />
                    </linearGradient>

                    <mask id={`mask-${id}`}>
                        <rect width="100%" height="100%" fill={`url(#fade-${id})`} />
                    </mask>

                    <filter id={`grain-${id}`} x="-20%" y="-20%" width="140%" height="140%">
                        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="5" result="noise" />
                        <feColorMatrix
                            in="noise"
                            type="matrix"
                            values="
                1 0 0 0 0
                0 1 0 0 0
                0 0 1 0 0
                0 0 0 30 -15"
                            result="noisey"
                        />
                        <feComposite in="noisey" in2="SourceGraphic" operator="multiply" />
                    </filter>

                    <filter id={`textGlow-${id}`} x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>

                    <clipPath id={`clip-${id}`}>
                        <use href={`#t-${id}`} />
                    </clipPath>
                </defs>

                <g mask={`url(#mask-${id})`}>
                    <use
                        href={`#t-${id}`}
                        fill="currentColor"
                        filter={isHovered ? `url(#textGlow-${id})` : "none"}
                        className="transition-all duration-300"
                    />
                    <g clipPath={`url(#clip-${id})`}>
                        <rect
                            width="100%"
                            height="100%"
                            filter={`url(#grain-${id})`}
                            fill="currentColor"
                            style={{
                                opacity: isHovered ? grainHoverOpacity : grainBaseOpacity,
                                transition: "opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1)"
                            }}
                        />
                    </g>
                    {isHovered && (
                        <g clipPath={`url(#clip-${id})`}>
                            <rect width="100%" height="100%" fill="currentColor" opacity="0.1" className="animate-pulse" />
                        </g>
                    )}
                </g>
            </svg>
        </div>
    )
}
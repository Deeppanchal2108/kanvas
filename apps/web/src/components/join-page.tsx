import React from 'react'
import { Button } from '@/components/ui/button'

function JoinPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-5rem)] px-6">
          

            <h2 className="text-2xl font-semibold text-foreground font-poppin mb-2 text-center">
                Projects you are invited to
            </h2>
            <p className="text-xl text-foreground font-poppin mb-8 text-center">
                will appear here
            </p>

            {/* Button */}
            <Button
                variant="outline"
                size="lg"
                className="mb-12"
            >
                Start building
            </Button>

            {/* Illustration */}
            <div className="relative">
                <div className="relative w-96 h-64">
                    {/* Back card */}
                    <div className="absolute top-8 left-4 w-80 h-48 bg-gradient-to-br from-teal-400/20 to-teal-600/20 rounded-2xl transform rotate-6 backdrop-blur-sm shadow-xl" />

                    {/* Middle card */}
                    <div className="absolute top-4 left-2 w-80 h-48 bg-gradient-to-br from-blue-400/20 to-blue-600/20 rounded-2xl transform rotate-3 backdrop-blur-sm shadow-xl" />

                    {/* Front card */}
                    <div className="absolute top-0 left-0 w-80 h-48 bg-gradient-to-br from-purple-400 via-purple-500 to-pink-500 rounded-2xl shadow-2xl overflow-hidden">
                        {/* Glass overlay */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />

                        {/* Content overlay */}
                        <div className="absolute bottom-6 left-6 right-6">
                            <div className="bg-white/20 backdrop-blur-md rounded-lg px-4 py-3 flex items-center gap-3">
                                <div className="w-8 h-8 bg-white/30 rounded-full flex items-center justify-center">
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M8 2L10.5 7L16 7.75L12 11.625L13 16L8 13.25L3 16L4 11.625L0 7.75L5.5 7L8 2Z" fill="white" opacity="0.8" />
                                    </svg>
                                </div>
                                <div className="flex-1">
                                    <div className="text-white/90 text-sm font-medium">Join the project</div>
                                </div>
                                <div className="w-6 h-6 bg-white/30 rounded flex items-center justify-center">
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M10 6L2 6M10 6L6 2M10 6L6 10" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        {/* Decorative elements */}
                        <div className="absolute top-6 right-6 w-16 h-16 bg-white/10 rounded-full blur-xl" />
                        <div className="absolute bottom-12 right-12 w-24 h-24 bg-pink-300/20 rounded-full blur-2xl" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default JoinPage
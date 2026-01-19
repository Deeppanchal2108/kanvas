"use client"
import React from 'react'
import { Button } from '@/components/ui/button'
import api from '@/lib/api'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

import PopUpJoinRoom from './popup-join'
function JoinPage() {
    const router = useRouter()
    const [isPopupOpen, setIsPopupOpen] = useState(false)
    const [isLoading, setIsLoading] = useState(false)


    const handleJoinProject = async (inviteCode: string) => {
        setIsLoading(true)
        try {
            const res = await api.post(
                `/user/join-room?sharedKey=${inviteCode}`
            )

           
            toast.success(res.data.message)

            if (res.data.room) {
                router.push(
                    `/canvas/${res.data.room.id}?sharedKey=${res.data.room.key}`
                )
            } else {
                toast.error("Failed to join room")
            }
        } catch {
            toast.error("Failed to join room")
        } finally {
            setIsLoading(false)
        }
    }


    return (
        <>
            
            <div className="px-8 py-5 sm:px-7 lg:px-20">
            <div className="flex flex-col mt-[-65px] items-center justify-center min-h-[calc(100vh-5rem)] px-4 sm:px-6">
                    <h2 className="text-2xl font-semibold text-foreground font-second text-center">
                        Projects you’re invited to
                    </h2>
                    <p className="text-xl text-foreground font-second mb-5 text-center">
                        Join them directly from here
                    </p>

                <Button
                    variant="outline"
                    size="lg"
                    className="mb-12 font-poppins"
                    onClick={() => setIsPopupOpen(true)}
                >
                    <span className="font-second">
                        Start building
                    </span>
                </Button>

                <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md">
                    <div className="relative aspect-[5/3]">

                        <div className="absolute inset-0 translate-x-3 translate-y-6 rotate-6 
                            bg-gradient-to-br from-teal-400/20 to-teal-600/20 
                            rounded-2xl backdrop-blur-sm shadow-xl 
                            sm:translate-x-4 sm:translate-y-8" />
                        <div className="absolute inset-0 translate-x-2 translate-y-3 rotate-3 
                            bg-gradient-to-br from-blue-400/20 to-blue-600/20 
                            rounded-2xl backdrop-blur-sm shadow-xl 
                            sm:translate-x-3 sm:translate-y-4" />
                        <div className="absolute inset-0 
                            bg-gradient-to-br from-purple-400 via-purple-500 to-pink-500 
                            rounded-2xl shadow-2xl overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
                            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6">
                                <div className="bg-white/20 backdrop-blur-md rounded-lg px-4 py-3 flex items-center gap-3">
                                    <div className="w-8 h-8 bg-white/30 rounded-full flex items-center justify-center shrink-0">
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                            <path
                                                d="M8 2L10.5 7L16 7.75L12 11.625L13 16L8 13.25L3 16L4 11.625L0 7.75L5.5 7L8 2Z"
                                                fill="white"
                                                opacity="0.8"
                                            />
                                        </svg>
                                    </div>
                                    <div className="flex-1">
                                        <div className="text-white/90 text-sm font-medium font-second">
                                            Join the project
                                        </div>
                                    </div>
                                    <div className="w-6 h-6 bg-white/30 rounded flex items-center justify-center shrink-0">
                                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                            <path
                                                d="M10 6L2 6M10 6L6 2M10 6L6 10"
                                                stroke="white"
                                                strokeWidth="1.5"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute top-6 right-6 w-12 h-12 sm:w-16 sm:h-16 bg-white/10 rounded-full blur-xl" />
                            <div className="absolute bottom-10 right-10 w-16 h-16 sm:w-24 sm:h-24 bg-pink-300/20 rounded-full blur-2xl" />
                        </div>
                    </div>
                </div>
            
            </div>

            <PopUpJoinRoom
                open={isPopupOpen}
                onOpenChange={setIsPopupOpen}
                onSubmit={handleJoinProject}
                />
            </div>
        </>
    )
}

export default JoinPage
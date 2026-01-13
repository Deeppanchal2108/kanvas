'use client'

import React, { useState } from 'react'
import { Star } from 'lucide-react'
import { toast } from 'sonner'
import api from '@/lib/api'

interface StarButtonProps {
    roomId: string
    initialStarred: boolean
}

function StarButton({ roomId, initialStarred }: StarButtonProps) {
    const [starred, setStarred] = useState(initialStarred)
    const [isAnimating, setIsAnimating] = useState(false)

    const handleStarClick = async (e: React.MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()

        const newStarredState = !starred

        setStarred(newStarredState)
        setIsAnimating(true)

        try {
            if (newStarredState) {
                await api.post(`/user/rooms/${roomId}/star`)
                toast.success('Room starred')
            } else {
                await api.delete(`/user/rooms/${roomId}/star`)
                toast.success('Room unstarred')
            }
        } catch (error) {
            console.error('Error toggling star:', error)
            toast.error('Failed to update star status')
          
            setStarred(!newStarredState)
        }

        setTimeout(() => setIsAnimating(false), 600)
    }

    return (
        <button
            onClick={handleStarClick}
            className="
                absolute top-3 right-3
                w-10 h-10
                rounded-lg
                bg-black/50 backdrop-blur-sm
                border border-white/10
                flex items-center justify-center
                opacity-0 group-hover:opacity-100
                transition-all duration-200
                hover:bg-black/70
                hover:scale-110
                active:scale-95
                z-10
            "
            aria-label={starred ? "Unstar project" : "Star project"}
        >
            <Star
                className={`
                    w-5 h-5
                    transition-all duration-300
                    ${starred
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-white/70'
                    }
                    ${isAnimating ? 'animate-star-pop' : ''}
                `}
            />
        </button>
    )
}

export default StarButton
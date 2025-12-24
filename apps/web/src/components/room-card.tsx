import React from 'react'
import Image from 'next/image'
import { Badge } from './ui/badge'

interface RoomCardProps {
    id: string
    name: string
    imageUrl?: string
    sharedType: 'private' | 'public'
    key: string
    updatedAt?: string
}

function RoomCard({
    id,
    name,
    imageUrl,
    sharedType,
    key,
    updatedAt,
}: RoomCardProps) {
    return (
        <div
          
            className="
        group cursor-pointer bg-transparent
    w-[340px]
    h-[280px]
        
      "
        >
            <div className="relative h-48 bg-neutral-800 rounded-xl overflow-hidden">
                {imageUrl ? (
                    <Image
                        src={imageUrl}
                        alt={name}
                        fill
                        className="object-cover"
                    />
                ) : (
                    <div className="h-full w-full bg-gradient-to-br from-neutral-800 to-neutral-900" />
                )}
            </div>

            <div className="p-4 px-1">
                <h3 className="text-sm font-medium text-foreground truncate">
                    {name}
                </h3>

                <div className="mt-1 flex items-center justify-between text-xs text-secondary-foreground">
                    <span>{updatedAt && `Edited ${updatedAt}`}</span>

                    <Badge
                        variant="outline"
                        className="border-neutral-600 text-neutral-200 bg-neutral-900/40"
                    >
                        {sharedType}
                    </Badge>

                </div>
            </div>
        </div>
    )
}

export default RoomCard

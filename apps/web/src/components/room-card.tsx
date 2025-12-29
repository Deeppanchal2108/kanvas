import React from 'react'
import Image from 'next/image'
import { Badge } from './ui/badge'

interface RoomCardProps {
    id: string
    name: string
    imageUrl?: string
    sharedType: 'private' | 'public'
    updatedAt?: string
}

function RoomCard({
    id,
    name,
    imageUrl,
    sharedType,
    updatedAt,
}: RoomCardProps) {
    return (
        <div
            className="
        group cursor-pointer bg-transparent
        w-[340px]
        h-[300px]
        transition-transform duration-200
        hover:-translate-y-1
      "
        >
            <div className="relative h-54 bg-neutral-800 rounded-xl overflow-hidden">
                {imageUrl ? (
                    <Image
                        src={imageUrl}
                        alt={name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                ) : (
                    <div className="h-full w-full bg-gradient-to-br from-neutral-800 to-neutral-900" />
                )}
            </div>

            <div className="p-3 px-1">
                <h3
                    className="
            text-[15px]
            font-sans font-medium
            text-foreground
            truncate
            tracking-tight
          "
                >
                    {name}
                </h3>

                <div
                    className="
            mt-1 flex items-center justify-between
            text-sm
            font-sans 
            text-secondary-foreground
          "
                >
                    <span className="opacity-80">
                        {updatedAt && `Edited ${updatedAt}`}
                    </span>

                    <Badge
                        variant="outline"
                        className="
              font-sans
              text-xs
              px-2 py-0.5
              border-neutral-600
              text-neutral-200
              bg-neutral-900/40
            "
                    >
                        {sharedType}
                    </Badge>
                </div>
            </div>
        </div>
    )
}

export default RoomCard

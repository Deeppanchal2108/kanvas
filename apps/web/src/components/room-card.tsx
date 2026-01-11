import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Badge } from './ui/badge'

import {formatRelativeDate} from '@/lib/date'
interface RoomCardProps {
    id: string
    slug: string
    imageUrl?: string
    sharedType: 'private' | 'public'
    updatedAt?: string
}


function RoomCard({
  id,
  slug,
  imageUrl,
  sharedType,
  updatedAt,
}: RoomCardProps) {
  return (
    <Link href={`/canvas/${id}`}>
    <div
      className="
        group cursor-pointer bg-transparent
        w-full
        h-[300px]
        transition-transform duration-200
        hover:-translate-y-1
        font-outfit
      "
    >
      <div className="relative h-[220px] bg-neutral-800 rounded-xl overflow-hidden">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={slug}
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
            font-medium
            text-foreground
            truncate
            tracking-tight
          "
        >
          {slug}
        </h3>

        <div
          className="
             flex items-center justify-between
            text-xs
            text-secondary-foreground
          "
        >
          <span className="opacity-80">
            {updatedAt && `Edited ${formatRelativeDate(updatedAt)}`}
          </span>

          <Badge
            variant="outline"
            className="
              text-xs
              px-2 py-0.5
              border-neutral-600
              text-neutral-200
              bg-neutral-900/40
              font-poppins
            "
          >
            {sharedType}
          </Badge>
        </div>
      </div>
    </div>
    </Link>
  )
}


export default RoomCard

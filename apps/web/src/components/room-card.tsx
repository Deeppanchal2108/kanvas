
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Badge } from './ui/badge'
import { formatRelativeDate } from '@/lib/date'

import StarButton from './star-button'
import RoomDropdownMenu from './room-dropdown-menu'
import { useState } from 'react'

interface RoomCardProps {
  id: string
  slug: string
  imageUrl?: string
  sharedType: 'private' | 'public'
  updatedAt?: string
  isStarred?: boolean
}

function RoomCard({
  id,
  slug,
  imageUrl,
  sharedType,
  updatedAt,
  isStarred = false,
}: RoomCardProps) {
  const [image, setImageUrl] = useState(imageUrl)
  const [name , setName ]=useState(slug)

  return (
    <div
      className="
                group cursor-pointer bg-transparent
                w-full
                h-[300px]
                transition-transform duration-200
                hover:-translate-y-1
                font-outfit
                relative
            "
    >
      <Link href={`/canvas/${id}`} className="block">
        <div className="relative h-[220px] bg-neutral-800 rounded-xl overflow-hidden">
          {image ? (
            <Image
              src={image}
              alt={slug}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-neutral-800 to-neutral-900" />
          )}
        </div>
      </Link>

      <StarButton roomId={id} initialStarred={isStarred} />

      <div className="p-3 px-1">

        <div className='
                        flex items-center justify-between'>
          <h3
            className="
                        text-[15px]
                        font-medium
                        text-foreground
                        truncate
                        tracking-tight
                    "
          >
            {name}
          </h3>
          <div className='mr-3 rounded-4xl bg-transparent hover:cursor-pointer ' >
            <RoomDropdownMenu slug={name} setName={setName} id={id} setImageUrl={setImageUrl} />
          </div>
                        </div>
     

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
  )
}

export default RoomCard
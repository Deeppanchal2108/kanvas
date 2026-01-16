'use client'

import React, { useEffect, useMemo, useState } from 'react'
import RoomCard from './room-card'
import api from '@/lib/api'
import { toast } from 'sonner'
import SelectSortOrder from './select-order'
import { Room } from './home-page'

function StarredPage() {
    const [rooms, setRooms] = useState<Room[]>([])
    const [sort, setSort] = useState<'newest' | 'oldest'>('newest')

    const BANNERS = ['/banner1.png', '/banner2.png', '/banner3.png'];

    const getRandomBanner = () => BANNERS[Math.floor(Math.random() * BANNERS.length)];


    useEffect(() => {
        const getStarredRooms = async () => {
            try {
                const res = await api.get('/user/starred-rooms')

                const mappedRooms: Room[] = res.data.rooms.map((room: any) => ({
                    id: room.id,
                    slug: room.slug,
                    sharedType: room.sharedType,
                    createdAt: room.createdAt,
                    updatedAt: room.updatedAt,
                    updatedAtTs: new Date(room.updatedAt).getTime(),
                    roomKey: room.key,
                    imageUrl: room.imageUrl || getRandomBanner(),
                    isStarred: true, 
                }))

                setRooms(mappedRooms)
            } catch (err) {
                console.error(err)
                toast.error('Failed to fetch starred rooms')
            }
        }

        getStarredRooms()
    }, [])

    const sortedRooms = useMemo(() => {
        return [...rooms].sort((a, b) =>
            sort === 'newest'
                ? b.updatedAtTs - a.updatedAtTs
                : a.updatedAtTs - b.updatedAtTs
        )
    }, [rooms, sort])

    return (
        <div className="px-8 py-5 sm:px-7 lg:px-20">
            <div className="flex items-center justify-end gap-3 mb-6">
                <SelectSortOrder value={sort} onChange={setSort} />
            </div>

            {sortedRooms.length === 0 ? (
                <p className="text-center text-muted-foreground ">
                    No starred rooms yet 
                </p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 sm:gap-x-7 gap-y-6">
                    {sortedRooms.map(({ roomKey, ...room }) => (
                        <RoomCard key={room.id} {...room} />
                    ))}
                </div>
            )}
        </div>
    )
}

export default StarredPage

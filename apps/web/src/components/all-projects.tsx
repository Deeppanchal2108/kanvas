'use client'

import React, { useEffect, useMemo, useState } from 'react'
import RoomCard from './room-card'
import api from '@/lib/api'
import { toast } from 'sonner'
import SelectSortOrder from './select-order'
import SelectVisibility from './select-visibility'
import { Room } from './home-page'
import { RoomCardSkeleton } from './skeleton-room-loader'

function AllProjects() {


    const [rooms, setRooms] = useState<Room[]>([])
    const [sort, setSort] = useState<'newest' | 'oldest'>('newest')
    const [visibility, setVisibility] =
        useState<'all' | 'public' | 'private'>('all')
    const [loading, setLoading]=useState(true)

    
    
    const BANNERS = ['/banner1.png', '/banner2.png', '/banner3.png', ];

    const getRandomBanner = () => BANNERS[Math.floor(Math.random() * BANNERS.length)];

    useEffect(() => {
        const getRooms = async () => {
            try {
                setLoading(true)
                const res = await api.get('/user/rooms')
                // console.log("here are rooms ", res.data.rooms)

                const mappedRooms: Room[] = res.data.rooms.map((room: any) => ({
                    id: room.id,
                    slug: room.slug,
                    sharedType: room.sharedType,
                    createdAt: room.createdAt,
                    updatedAt: room.updatedAt,
                    updatedAtTs: new Date(room.updatedAt).getTime(),
                    roomKey: room.key,
                    imageUrl: room.imageUrl || getRandomBanner() ,
                    isStarred: room.isStarred || false, 
                }))

                setRooms(mappedRooms)
            } catch (err) {
                console.error(err)
                toast.error('Failed to fetch rooms')
            } finally {
                setLoading(false)
            }
        }

        getRooms()
    }, [])


    const filteredRooms = useMemo(() => {
        let result = rooms

        if (visibility !== 'all') {
            result = result.filter(r => r.sharedType === visibility)
        }

        return [...result].sort((a, b) =>
            sort === 'newest'
                ? b.updatedAtTs - a.updatedAtTs
                : a.updatedAtTs - b.updatedAtTs
        )
    }, [rooms, visibility, sort])
    const isEmpty = !loading && filteredRooms.length === 0


  return (
      <div className="px-8 py-5 sm:px-7 lg:px-20">

          <div className="flex items-center justify-end gap-3 mb-6">
              <SelectSortOrder
                  value={sort}
                  onChange={setSort}
              />
              <SelectVisibility
                  value={visibility}
                  onChange={setVisibility}
              />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 sm:gap-x-7 gap-y-6">
             

              {loading && (
                  Array.from({ length: 6 }).map((_, i) => (
                      <RoomCardSkeleton key={i} />
                  ))
              )}

              {isEmpty && (
                  <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
                      <p className="text-lg font-medium text-foreground font-second">
                          No projects found
                      </p>
                      <p className="text-sm text-muted-foreground mt-1 font-second">
                          Create a new project to get started
                      </p>
                  </div>
              )}

              {!loading && filteredRooms.length > 0 && (
                  filteredRooms.map(({ roomKey, ...room }) => (
                      <RoomCard key={room.id} {...room} />
                  ))
              )}


          </div>
      </div>
  )
}

export default AllProjects

'use client'

import React, { useEffect, useMemo, useState } from 'react'
import RoomCard from './room-card'
import api from '@/lib/api'
import { toast } from 'sonner'
import SelectSortOrder from './select-order'
import { Button } from "@/components/ui/button"
import Link from 'next/link'

import { Room } from './home-page'
import { RoomCardSkeleton } from './skeleton-room-loader'


function StarredPage() {
    const [rooms, setRooms] = useState<Room[]>([])
    const [sort, setSort] = useState<'newest' | 'oldest'>('newest')
    const[ loading , setLoading] = useState(true)

    const BANNERS = ['/banner1.png', '/banner2.png', '/banner3.png'];

    const getRandomBanner = () => BANNERS[Math.floor(Math.random() * BANNERS.length)];


    useEffect(() => {
        const getStarredRooms = async () => {
            try {
                setLoading(true)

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
            finally {
                setLoading(false)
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
            {!loading && sortedRooms.length > 0 && (
                <div className="flex items-center justify-end gap-3 mb-6">
                    <SelectSortOrder value={sort} onChange={setSort} />
                </div>
            )}

            {loading && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 sm:gap-x-7 gap-y-6">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <RoomCardSkeleton key={i} />
                    ))}
                </div>
            )}

            {!loading && sortedRooms.length === 0 ? (
                <>
                    <div className="flex flex-col mt-[-65px] items-center justify-center min-h-[calc(100vh-5rem)] px-4 sm:px-6">
                        <h2 className="text-2xl font-semibold text-foreground font-second text-center">
                            Star projects to access them 
                        </h2>
                        <p className="text-xl text-foreground font-second mb-5 text-center">
                            quickly from any workspace
                        </p>
                        <Link href={"/dashboard/all"}>
                        <Button
                            variant="outline"
                            size="lg"
                            className="mb-12 font-second"
                           
                        >
                            <span className="font-second">
                                Browse projects
                            </span>
                            </Button>
                        </Link>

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
                                                    Star a project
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

                    
                </>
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

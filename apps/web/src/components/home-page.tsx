'use client'
import React from 'react'
import RoomCard from './room-card'
import CreateBtn from './create-btn'
import PopUpCreateRoom from './popup-create-room'
import { useState } from 'react'

const dummyRooms = [
  {
    id: '1',
    name: 'Project Hub',
    sharedType: 'private' as const,
    imageUrl: '/image.png',
    updatedAt: '3 days ago',
  },
  {
    id: '2',
    name: 'Design Room',
    sharedType: 'public' as const,
    imageUrl: '/image.png',
    updatedAt: '1 day ago',
  },
  {
    id: '3',
    name: 'Dev Space',
    sharedType: 'private' as const,
    imageUrl: '/image.png',
    updatedAt: '5 hours ago',
  },
  {
    id: '4',
    name: 'Marketing',
    sharedType: 'public' as const,
    imageUrl: '/image.png',
    updatedAt: 'Yesterday',
  },
  {
    id: '5',
    name: 'Research Lab',
    sharedType: 'private' as const,
    imageUrl: '/image.png',
    updatedAt: '2 days ago',
  },
]

function HomePage() {
  const [open, setOpen] = useState(false);

  const [roomName, setRoomName] = useState("");
  
  const onSubmit = (name: string) => {
    // Logic to create a new room
    console.log("Creating room:", name);
  }
  return (
    <div className="p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">

        <CreateBtn onOpen={() => setOpen(true)} />
        <PopUpCreateRoom open={open} onOpenChange={setOpen}  onSubmit={onSubmit}/>

        {dummyRooms.slice(0, 2).map(room => (
          <RoomCard
            key={room.id}
            {...room}
          />
        ))}
        {dummyRooms.slice(2).map(room => (
          <RoomCard
            key={room.id}
            {...room}
          />
        ))}

      </div>
    </div>
  )
}

export default HomePage

import React from 'react'
import RoomCard from './room-card'
import CreateBtn from './create-btn'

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
  return (
    <div className="p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">

        {/* Create button – takes 1 column */}
        <CreateBtn />

        {/* First row remaining 2 cards */}
        {dummyRooms.slice(0, 2).map(room => (
          <RoomCard
            key={room.id}
            {...room}
          />
        ))}

        {/* Second row – 3 cards */}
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

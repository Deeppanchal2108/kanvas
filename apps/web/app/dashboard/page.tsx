'use client'
import api from '@/lib/api'
import React, { useState, useEffect } from 'react'
import { Loader2, Users, Calendar, Key, Share2, ExternalLink } from 'lucide-react'
import Link from 'next/link'

interface Room{
  id: string,
  sharedType: string,
  key: string,
  slug: string,
  createdAt : Date
}

export default function Dashboard() {
  const [rooms, setRooms] = useState<Room[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    fetchRooms()
  }, [])

  const fetchRooms = async () => {
    try {
      setLoading(true)
      const response = await api.get('/user/rooms')
      setRooms(response.data.rooms || [])
    } catch (err) {
      setError('Failed to fetch rooms')
      console.error('Error fetching rooms:', err)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString:Date ) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const copyToClipboard = (text :string) => {
    navigator.clipboard.writeText(text)
    // Replace with: toast.success('Copied to clipboard!')
    alert('Copied to clipboard!')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading your rooms...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-md p-8 max-w-md w-full">
          <div className="text-center">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-red-600 text-xl">!</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Error Loading Rooms</h3>
            <p className="text-gray-600 mb-4">{error}</p>
            <button
              onClick={fetchRooms}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Rooms Dashboard</h1>
          <p className="text-gray-600">Manage and view all your created rooms</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Rooms</p>
                <p className="text-2xl font-bold text-gray-900">{rooms.length}</p>
              </div>
              <Users className="w-10 h-10 text-blue-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Public Rooms</p>
                <p className="text-2xl font-bold text-gray-900">
                  {rooms.filter(r => r.sharedType === 'public').length}
                </p>
              </div>
              <Share2 className="w-10 h-10 text-green-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Private Rooms</p>
                <p className="text-2xl font-bold text-gray-900">
                  {rooms.filter(r => r.sharedType === 'private').length}
                </p>
              </div>
              <Key className="w-10 h-10 text-purple-600" />
            </div>
          </div>
        </div>

        {/* Rooms List */}
        {rooms.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No rooms yet</h3>
            <p className="text-gray-600 mb-6">Create your first room to get started</p>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
              Create Room
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
              <h2 className="text-lg font-semibold text-gray-900">Your Rooms</h2>
            </div>
            <div className="divide-y divide-gray-200">
                {rooms.map((room) => (
                
                  <Link href={`/canvas/${room.id}`}  key={room.id}>
                
                <div className="p-6 hover:bg-gray-50 transition">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{room.slug}</h3>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${room.sharedType === 'public'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-purple-100 text-purple-800'
                          }`}>
                          {room.sharedType}
                        </span>
                      </div>

                      <div className="flex items-center gap-6 text-sm text-gray-600 mb-3">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>Created {formatDate(room.createdAt)}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Key className="w-4 h-4" />
                          <span className="font-mono text-xs">{room.key}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => copyToClipboard(room.slug)}
                          className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                        >
                          Copy Slug
                        </button>
                        <button
                          onClick={() => copyToClipboard(room.key)}
                          className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                        >
                          Copy Key
                        </button>
                      </div>
                    </div>

                    <button className="ml-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition">
                      <ExternalLink className="w-5 h-5" />
                    </button>
                  </div>
                    </div>
                  </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
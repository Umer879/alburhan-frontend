'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import api from '@/utlis/api' 

export default function ManagePrograms() {
  const router = useRouter()
  const [programs, setPrograms] = useState([])

  // ✅ Fetch programs from backend API
  useEffect(() => {
    const fetchPrograms = async () => {
      try {
        const response = await api.get('/programs') // Your backend endpoint
        setPrograms(response.data) // Adjust based on API response shape
        console.log(response.data)
      } catch (error) {
        console.error('Error fetching programs:', error)
      }
    }

    fetchPrograms()
  }, [])

  const handleCardClick = (id) => {
    router.push(`/super-admin/programs/${id}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 to-pink-400 py-10 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10 text-white">Published All Programs</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {programs.map((program) => (
            <div
              key={program._id}
              onClick={() => handleCardClick(program._id)}
              className="cursor-pointer bg-white shadow-md rounded-xl overflow-hidden transition-transform duration-300 hover:scale-105"
            >
              <img src={`http://localhost:8000/uploads/${program.image}`} className='w-full h-50 object-cover' alt="Program Image" />

              <div className="p-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{program.title}</h3>
                <p className="text-gray-600 mb-3">{program.des}</p>
                <p className="text-sm text-gray-500">Start Date: {program.startDate}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

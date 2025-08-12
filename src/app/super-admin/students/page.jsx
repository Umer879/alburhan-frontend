'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import axiosInstance from '@/utlis/api'

export default function ViewAllStudentsPage() {
  const router = useRouter()
  const [students, setStudents] = useState([])

  // Fetch all students from backend
  const fetchStudents = async () => {
    try {
      const response = await axiosInstance.get('/students') // Make sure this API route exists
      setStudents(response.data)
      console.log(response.data)
    } catch (error) {
      console.error('Error fetching students:', error)
    }
  }

  useEffect(() => {
    fetchStudents()
  }, [])

  const programData = [
    {
      id: 'all',
      name: 'Total Students',
      description: 'View all students from all programs.',
      img: '/assets/programs/logo.avif',
      count: students.length,
    },
    {
      id: 'shabab',
      name: 'Shabab Alburhan',
      description: 'Students enrolled in Shabab Alburhan.',
      img: '/assets/programs/logo.avif',
      count: students.filter((s) => s.program.toLowerCase() === 'shabab').length,
    },
    {
      id: 'atfal',
      name: 'Atfal Alburhan',
      description: 'Students enrolled in Atfal Alburhan.',
      img: '/assets/programs/logo.avif',
      count: students.filter((s) => s.program.toLowerCase() === 'atfal').length,
    },
  ]

  return (
    <section className="p-6 min-h-screen bg-gradient-to-br from-purple-500 to-pink-400">
      <h1 className="text-4xl font-extrabold text-center text-white mb-10">Student Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {programData.map((program) => (
          <div
            key={program.id}
            onClick={() => router.push(`/super-admin/students/${program.id}`)}
            className="cursor-pointer bg-white p-6 rounded-3xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 border-t-4 border-orange-500 hover:border-orange-400"
          >
            <div className="flex flex-col items-center">
              <img
                src={program.img}
                alt={program.name}
                width={150}
                height={150}
                className="object-cover my-4"
              />
              <h3 className="text-2xl font-semibold text-blue-800">{program.name}</h3>
              <p className="text-gray-600 text-center mt-1 text-sm">{program.description}</p>
              <p className="text-4xl font-extrabold text-violet-700 mt-3">{program.count}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

'use client'
import { useRouter } from 'next/navigation'

import { useState } from 'react'
import Swal from 'sweetalert2'
import axiosInstance from '@/utlis/api'

export default function AddStudentForm() {
    const router = useRouter()


  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    program: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await axiosInstance.post('/students', formData)
      Swal.fire('Success', 'Student added successfully!', 'success')
      setFormData({ name: '', phone: '', program: '' })
      router.push('/super-admin/students')
    } catch (err) {
      Swal.fire('Error', 'Failed to add student', 'error')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 to-pink-400 py-10 px-4 md:px-8">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-center bg-gradient-to-r from-black to-blue-600 py-3 text-white mb-6 rounded-md">
          Add New Student
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Enter name"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Phone</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Enter phone number"
            />
          </div>

          {/* Program */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Program</label>
            <input
              type="text"
              name="program"
              value={formData.program}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Enter program"
            />
          </div>

          <button
            type="submit"
            className="bg-gradient-to-r from-black to-blue-600 text-white font-semibold p-3 px-4 rounded-[30px] hover:opacity-90 transition"
          >
            Add Student
          </button>
        </form>
      </div>
    </div>
  )
}

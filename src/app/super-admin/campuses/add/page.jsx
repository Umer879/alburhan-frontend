'use client'
import { useRouter } from 'next/navigation'

import { useState } from 'react'
import Swal from 'sweetalert2'
import api from '@/utlis/api'

export default function AddCampusForm() {

  const router = useRouter()

  const [formData, setFormData] = useState({
    campusName: '',
    location: '',
    established: '',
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
      const response = await api.post('/campus', formData)

      if (response.status === 201 || response.status === 200) {
        Swal.fire('Success', 'Campus added successfully!', 'success')
        setFormData({ campusName: '', location: '', established: '' })
        router.push('/super-admin/campuses')

      } else {
        Swal.fire('Error', 'Unexpected response from server', 'error')
      }
    } catch (err) {
      console.error('API Error:', err)
      Swal.fire('Error', err.response?.data?.message || 'Failed to add campus', 'error')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 to-pink-400 py-10 px-4 md:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-center bg-gradient-to-r from-black to-blue-600 py-3 text-white mb-6">
          Add New Campus
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Campus Name</label>
            <input
              type="text"
              name="campusName"
              value={formData.campusName}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Enter campus name"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Enter location"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Established</label>
            <input
              type="date"
              name="established"
              value={formData.established}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Established"
            />
          </div>

          <button
            type="submit"
            className="bg-gradient-to-r from-black to-blue-600 text-white font-semibold p-3 px-4 rounded-[30px] hover:opacity-90 transition"
          >
            Add Campus
          </button>
        </form>
      </div>
    </div>
  )
}

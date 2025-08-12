'use client'
import { useRouter } from 'next/navigation'

import { useState } from 'react'
import Swal from 'sweetalert2'
import api from '@/utlis/api' // ✅ Axios instance

export default function AddProgramForm() {

  const router = useRouter()

  const [formData, setFormData] = useState({
    title: '',
    des: '',
    startDate: '',
  })
  const [image, setImage] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleImageChange = (e) => {
    setImage(e.target.files[0])
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const data = new FormData()
      data.append('title', formData.title)
      data.append('des', formData.des)
      data.append('startDate', formData.startDate)
      data.append('image', image)

      const response = await api.post('/programs', data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })

      if (response.status === 201 || response.status === 200) {
        Swal.fire('Success', 'Program added successfully!', 'success')
        setFormData({ title: '', des: '', startDate: '' })
        router.push('/super-admin/programs')

        setImage(null)
      } else {
        Swal.fire('Error', 'Unexpected server response', 'error')
      }
    } catch (err) {
      console.error('API Error:', err)
      Swal.fire('Error', err.response?.data?.message || 'Failed to add program', 'error')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 to-pink-400 py-10 px-4 md:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-center bg-gradient-to-r from-black to-blue-600 py-3 text-white mb-6">
          Add New Program
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Enter program title"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Description</label>
            <textarea
              name="des"
              value={formData.des}
              onChange={handleChange}
              required
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Enter program description"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Start Date</label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Image</label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleImageChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <button
            type="submit"
            className="bg-gradient-to-r from-black to-blue-600 text-white font-semibold p-3 px-4 rounded-[30px] hover:opacity-90 transition"
          >
            Add Program
          </button>
        </form>
      </div>
    </div>
  )
}

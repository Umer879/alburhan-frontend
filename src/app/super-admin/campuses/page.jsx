'use client'

import { useEffect, useState } from 'react'
import { FaTrash, FaEdit } from 'react-icons/fa'
import Swal from 'sweetalert2'
import axiosInstance from '@/utlis/api'

export default function ManageCampuses() {
  const [campuses, setCampuses] = useState([])

  const fetchCampuses = async () => {
    try {
      const res = await axiosInstance.get('/campus')
      setCampuses(res.data)
    } catch (error) {
      console.error('Error fetching campuses:', error)
    }
  }

  useEffect(() => {
    fetchCampuses()
  }, [])

  const deleteCampus = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: 'Do you want to delete this campus?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
    })

    if (result.isConfirmed) {
      try {
        await axiosInstance.delete(`/campus/${id}`)
        Swal.fire('Deleted!', 'Campus has been deleted.', 'success')
        fetchCampuses()
      } catch (error) {
        Swal.fire('Error', 'Failed to delete campus.', 'error')
      }
    }
  }

  const editCampus = (campus) => {
    Swal.fire({
      title: 'Edit Campus',
      html: `
        <input id="swal-input1" class="swal2-input" placeholder="Campus Name" value="${campus.campusName}" />
        <input id="swal-input2" class="swal2-input" placeholder="Location" value="${campus.location}" />
        <input id="swal-input3" class="swal2-input" placeholder="Contact" value="${campus.established}" />
      `,
      showCancelButton: true,
      confirmButtonText: 'Update',
      focusConfirm: false,
      preConfirm: async () => {
        const name = document.getElementById('swal-input1').value
        const location = document.getElementById('swal-input2').value
        const established = document.getElementById('swal-input3').value

        try {
          await axiosInstance.put(`/campus/${campus._id}`, {
            name,
            location,
            established,
          })

          Swal.fire('Updated!', 'Campus updated successfully.', 'success')
          fetchCampuses()
        } catch (error) {
          Swal.fire('Error', 'Failed to update campus.', 'error')
        }
      },
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 to-pink-400 py-10 px-4 md:px-8">
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Manage Campuses</h2>

        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border border-gray-300 rounded-lg">
            <thead>
              <tr className="bg-gradient-to-r from-black to-blue-600 text-white">
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Location</th>
                <th className="py-3 px-4">Established</th>
                <th className="py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {campuses.map((campus) => (
                <tr key={campus._id} className="border-t border-gray-300 hover:bg-gray-50">
                  <td className="py-3 px-4 border-r border-gray-300">{campus.campusName}</td>
                  <td className="py-3 px-4 border-r border-gray-300">{campus.location}</td>
                  <td className="py-3 px-4 border-r border-gray-300">{campus.established}</td>
                  <td className="py-3 px-4 border-r border-gray-300">
                    <div className="flex gap-2">
                      <button
                        onClick={() => editCampus(campus)}
                        className="bg-blue-500 hover:bg-blue-600 text-white w-[40px] h-[40px] rounded-full flex justify-center items-center"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => deleteCampus(campus._id)}
                        className="bg-red-500 hover:bg-red-600 text-white w-[40px] h-[40px] rounded-full flex justify-center items-center"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

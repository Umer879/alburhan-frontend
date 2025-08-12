'use client'
import { useState, useEffect } from 'react'
import Swal from 'sweetalert2'
import { FaTrash, FaEdit } from 'react-icons/fa'
import axiosInstance from '@/utlis/api' // Make sure this points to your axios config

export default function ManageDetails() {
  const [details, setDetails] = useState([])

  useEffect(() => {
    fetchDetails()
  }, [])

  const fetchDetails = async () => {
    try {
      const res = await axiosInstance.get('/details')
      setDetails(res.data)
    } catch (error) {
      Swal.fire('Error', 'Failed to load data', 'error')
    }
  }

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'You want to delete this batch?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete',
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axiosInstance.delete(`/details/${id}`)
          setDetails(prev => prev.filter(item => item._id !== id))
          Swal.fire('Deleted!', 'Batch has been removed.', 'success')
        } catch (error) {
          Swal.fire('Error', 'Delete failed', 'error')
        }
      }
    })
  }

  const handleEdit = (id) => {
    const item = details.find(d => d._id === id)

    Swal.fire({
      title: 'Edit Batch',
      html: `
        <input id="swal-input1" class="swal2-input" placeholder="Batch" value="${item.batch}" />
        <input id="swal-input2" class="swal2-input" placeholder="Status" value="${item.status}" />
        <input id="swal-input3" class="swal2-input" placeholder="Start Date" value="${item.startDate?.substring(0,10)}" />
        <input id="swal-input4" class="swal2-input" placeholder="End Date" value="${item.endDate?.substring(0,10)}" />
      `,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: 'Update',
      preConfirm: async () => {
        const batch = document.getElementById('swal-input1').value
        const status = document.getElementById('swal-input2').value
        const startDate = document.getElementById('swal-input3').value
        const endDate = document.getElementById('swal-input4').value

        try {
          await axiosInstance.put(`/details/${id}`, {
            batch,
            status,
            startDate,
            endDate
          })
          Swal.fire('Updated!', 'Batch updated successfully', 'success')
          fetchDetails()
        } catch (err) {
          Swal.fire('Error', 'Update failed', 'error')
        }
      }
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 to-pink-400 py-10 px-4 md:px-8">
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Ilm-e-deen course details</h2>

        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border border-gray-300 rounded-lg">
            <thead>
              <tr className="bg-gradient-to-r from-black to-blue-600 text-white">
                <th className="py-3 px-4">#</th>
                <th className="py-3 px-4">Batch</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Start Date</th>
                <th className="py-3 px-4">End Date</th>
                <th className="py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {details.map((item, index) => (
                <tr key={item._id} className="border-t border-gray-300 hover:bg-gray-50">
                  <td className="py-3 px-4 border-r border-gray-300">{index + 1}</td>
                  <td className="py-3 px-4 border-r border-gray-300">{item.batch}</td>
                  <td className="py-3 px-4 border-r border-gray-300">{item.status}</td>
                  <td className="py-3 px-4 border-r border-gray-300">{new Date(item.startDate).toLocaleDateString()}</td>
                  <td className="py-3 px-4 border-r border-gray-300">{new Date(item.endDate).toLocaleDateString()}</td>
                  <td className="py-3 px-4 border-r border-gray-300">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(item._id)}
                        className="bg-blue-500 hover:bg-blue-600 text-white w-[40px] h-[40px] rounded-full flex justify-center items-center"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => handleDelete(item._id)}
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

'use client'
import { useState, useEffect } from 'react'
import Swal from 'sweetalert2'
import { FaTrash, FaEdit } from 'react-icons/fa'
import axiosInstance from '@/utlis/api' // 💡 Import axios

export default function ManageAdmins() {
  const [admins, setAdmins] = useState([])

  // ✅ GET all admins from backend
  useEffect(() => {
    fetchAdmins()
  }, [])

  const fetchAdmins = async () => {
    try {
      const res = await axiosInstance.get('/admin')
      setAdmins(res.data)
    } catch (error) {
      console.error('Failed to fetch admins:', error)
      Swal.fire('Error', 'Could not load admins', 'error')
    }
  }

  // ✅ DELETE admin from backend
  const handleDelete = (id) => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'You want to delete this admin?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete',
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axiosInstance.delete(`/admin/${id}`)
          setAdmins(prev => prev.filter(admin => admin._id !== id))
          Swal.fire('Deleted!', 'Admin has been removed.', 'success')
        } catch (error) {
          Swal.fire('Error', 'Failed to delete admin', 'error')
        }
      }
    })
  }

  // ✅ EDIT admin using SweetAlert2 popup
  const handleEdit = (id) => {
    const adminToEdit = admins.find(admin => admin._id === id)

    Swal.fire({
      title: 'Edit Admin',
      html: `
        <input id="swal-input1" class="swal2-input" placeholder="Name" value="${adminToEdit.name}" />
        <input id="swal-input2" class="swal2-input" placeholder="Email" value="${adminToEdit.email}" />
        <input id="swal-input3" class="swal2-input" placeholder="Password" value="${adminToEdit.password}" />
        <input id="swal-input4" class="swal2-input" placeholder="Phone" value="${adminToEdit.phone}" />
      `,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: 'Update',
      preConfirm: async () => {
        const name = document.getElementById('swal-input1').value
        const email = document.getElementById('swal-input2').value
        const password = document.getElementById('swal-input3').value
        const phone = document.getElementById('swal-input4').value

        try {
          await axiosInstance.put(`/admin/${id}`, {
            name,
            email,
            password,
            phone,
          })

          Swal.fire('Success', 'Admin updated successfully!', 'success')
          fetchAdmins()
        } catch (err) {
          console.error('Update error:', err)
          Swal.fire('Error', 'Failed to update admin', 'error')
        }
      }
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 to-pink-400 py-10 px-4 md:px-8">
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Manage Admins</h2>

        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border border-gray-300 rounded-lg">
            <thead>
              <tr className="bg-gradient-to-r from-black to-blue-600 text-white">
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Password</th>
                <th className="py-3 px-4">Phone</th>
                <th className="py-3 px-4">Created At</th>
                <th className="py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {admins.map((admin) => (
                <tr key={admin._id} className="border-t border-gray-300 hover:bg-gray-50">
                  <td className="py-3 px-4 border-r border-gray-300">{admin.name}</td>
                  <td className="py-3 px-4 border-r border-gray-300">{admin.email}</td>
                  <td className="py-3 px-4 border-r border-gray-300">{admin.password}</td>
                  <td className="py-3 px-4 border-r border-gray-300">{admin.phone}</td>
                  <td className="py-3 px-4 border-r border-gray-300">
                    {new Date(admin.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4 border-r border-gray-300">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(admin._id)}
                        className="bg-blue-500 hover:bg-blue-600 text-white w-[40px] h-[40px] rounded-full flex justify-center items-center"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => handleDelete(admin._id)}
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

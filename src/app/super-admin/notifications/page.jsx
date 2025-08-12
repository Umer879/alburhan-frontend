'use client'

import { useState, useEffect } from 'react'
import { FaEdit, FaTrash } from 'react-icons/fa'
import Swal from 'sweetalert2'
import api from '@/utlis/api'

export default function SendNotification() {
  const [message, setMessage] = useState('')
  const [editId, setEditId] = useState(null)
  const [notifications, setNotifications] = useState([])

  useEffect(() => {
    fetchNotifications()
  }, [])

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/notifications/all')
      setNotifications(res.data)
    } catch (err) {
      console.error('Failed to fetch notifications', err)
    }
  }

  const handleSend = async () => {
    if (!message.trim()) {
      Swal.fire('Message is empty!', 'Please enter a message.', 'warning')
      return
    }

    try {
      if (editId) {
        const res = await api.put(`/notifications/${editId}`, { message })
        if (res.status === 200) {
          Swal.fire('Updated!', 'Notification updated successfully.', 'success')
        }
        setEditId(null)
      } else {
        const res = await api.post('/notifications/send', { message })
        if (res.status === 201) {
          Swal.fire('Sent!', 'Notification sent to all admins.', 'success')
        }
      }
      setMessage('')
      fetchNotifications()
    } catch (err) {
      console.error(err)
      Swal.fire('Error', 'Failed to send or update notification.', 'error')
    }
  }

  const handleEdit = (id) => {
    const noti = notifications.find((n) => n._id === id)
    if (noti) {
      setMessage(noti.message)
      setEditId(id)
    }
  }

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: 'Are you sure?',
      text: 'You won\'t be able to revert this!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    })

    if (confirm.isConfirmed) {
      try {
        await api.delete(`/notifications/${id}`)
        Swal.fire('Deleted!', 'Notification has been deleted.', 'success')
        fetchNotifications()
      } catch (err) {
        console.error(err)
        Swal.fire('Error', 'Failed to delete notification.', 'error')
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 to-pink-400 py-10 px-4 md:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          {editId ? 'Edit Notification' : 'Send Notification to Admins'}
        </h2>

        <div className="space-y-6">
          <div>
            <label className="block font-semibold text-gray-700 mb-1">Message:</label>
            <textarea
              className="w-full h-40 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your notification message here..."
            />
          </div>

          <div className="text-right">
            <button
              onClick={handleSend}
              className="bg-gradient-to-r from-black to-blue-600 text-white font-semibold px-6 py-3 rounded-[30px] transition duration-200"
            >
              {editId ? 'Update' : 'Send to All Admins'}
            </button>
          </div>
        </div>

        <div className="mt-10">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Sent Notifications</h3>
          {notifications.length === 0 ? (
            <p className="text-gray-600">No notifications sent yet.</p>
          ) : (
            <ul className="space-y-4">
              {notifications.map((noti, index) => (
                <li key={noti._id || index} className="bg-gray-100 p-4 rounded-md shadow-sm">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-gray-800">{noti.message}</p>
                      <p className="text-sm text-gray-500 mt-1">
                        {new Date(noti.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(noti._id)}
                        className="bg-blue-500 hover:bg-blue-600 text-white w-[40px] h-[40px] rounded-full flex justify-center items-center"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => handleDelete(noti._id)}
                        className="bg-red-500 hover:bg-red-600 text-white w-[40px] h-[40px] rounded-full flex justify-center items-center"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
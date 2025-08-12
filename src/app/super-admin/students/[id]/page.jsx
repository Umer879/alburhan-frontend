'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Swal from 'sweetalert2'
import { FaTrash, FaEdit, FaDownload } from 'react-icons/fa'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import axiosInstance from '@/utlis/api'

export default function StudentsByProgram() {
  const { id } = useParams()
  const [students, setStudents] = useState([])

  useEffect(() => {
    fetchStudents()
  }, [])

  const fetchStudents = async () => {
    try {
      const res = await axiosInstance.get('/students')
      setStudents(res.data)
      console.log(res.data);
      
    } catch (error) {
      console.error('Error fetching students:', error)
      Swal.fire('Error', 'Failed to load students', 'error')
    }
  }

  const handleEdit = (studentToEdit) => {
    Swal.fire({
      title: 'Edit Student',
      html: `
        <input id="swal-input1" class="swal2-input" placeholder="Name" value="${studentToEdit.name}" />
        <input id="swal-input2" class="swal2-input" placeholder="Phone" value="${studentToEdit.phone}" />
        <input id="swal-input3" class="swal2-input" placeholder="Program" value="${studentToEdit.program}" />
      `,
      showCancelButton: true,
      confirmButtonText: 'Update',
      focusConfirm: false,
      preConfirm: async () => {
        const name = document.getElementById('swal-input1').value
        const phone = document.getElementById('swal-input2').value
        const program = document.getElementById('swal-input3').value

        try {
          await axiosInstance.put(`/students/${studentToEdit._id}`, {
            name,
            phone,
            program,
          })

          Swal.fire('Updated!', 'Student updated successfully.', 'success')
          fetchStudents()
        } catch (err) {
          Swal.fire('Error', 'Failed to update student.', 'error')
        }
      },
    })
  }

  const handleDelete = async (studentId) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: 'You want to delete this student?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
    })

    if (result.isConfirmed) {
      try {
        await axiosInstance.delete(`/students/${studentId}`)
        Swal.fire('Deleted!', 'Student deleted successfully.', 'success')
        fetchStudents()
      } catch (error) {
        Swal.fire('Error', 'Failed to delete student.', 'error')
      }
    }
  }

  const handleDownloadPDF = () => {
    const doc = new jsPDF()
    doc.setFontSize(16)
    const title =
      id === 'all'
        ? 'All Students'
        : `Students in ${id.charAt(0).toUpperCase() + id.slice(1)}`
    doc.text(title, 14, 20)

    autoTable(doc, {
      startY: 30,
      head: [['Name', 'Phone', 'Program']],
      body: filteredStudents.map((student) => [
        student.name,
        student.phone,
        student.program,
      ]),
    })

    doc.save(`${title}.pdf`)
  }

  const filteredStudents =
    id === 'all'
      ? students
      : students.filter((s) => s.program?.toLowerCase() === id?.toLowerCase())

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 to-pink-400 py-10 px-4 md:px-8">
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            {id === 'all'
              ? 'All Students'
              : `Students in ${id.charAt(0).toUpperCase() + id.slice(1)}`}
          </h2>
          <button
            onClick={handleDownloadPDF}
            className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2 px-4 py-2 rounded-lg shadow-md"
          >
            <FaDownload />
            Download PDF
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border border-gray-300 rounded-lg">
            <thead>
              <tr className="bg-gradient-to-r from-black to-blue-600 text-white">
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Phone</th>
                <th className="py-3 px-4">Program</th>
                <th className="py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr
                  key={student._id}
                  className="border-t border-gray-300 hover:bg-gray-50"
                >
                  <td className="py-3 px-4 border-r border-gray-300">
                    {student.name}
                  </td>
                  <td className="py-3 px-4 border-r border-gray-300">
                    {student.phone}
                  </td>
                  <td className="py-3 px-4 border-r border-gray-300">
                    {student.program}
                  </td>
                  <td className="py-3 px-4 border-r border-gray-300">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(student)}
                        className="bg-blue-500 hover:bg-blue-600 text-white w-[40px] h-[40px] rounded-full flex justify-center items-center"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => handleDelete(student._id)}
                        className="bg-red-500 hover:bg-red-600 text-white w-[40px] h-[40px] rounded-full flex justify-center items-center"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center py-4 text-gray-500">
                    No students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

'use client'
import { FaUserShield, FaSchool, FaUsers, FaBookOpen, FaBell } from 'react-icons/fa'
import Link from 'next/link'

const dashboardItems = [
  { title: 'Manage Admins', icon: <FaUserShield size={30} />, href: '/super-admin/admins', color: 'from-blue-500 to-blue-700' },
  { title: 'Manage Campuses', icon: <FaSchool size={30} />, href: '/super-admin/campuses', color: 'from-green-500 to-green-700' },
  { title: 'View All Students', icon: <FaUsers size={30} />, href: '/super-admin/students', color: 'from-purple-500 to-purple-700' },
  { title: 'Manage Programs', icon: <FaBookOpen size={30} />, href: '/super-admin/programs', color: 'from-yellow-500 to-yellow-700' },
  { title: 'Send Notifications', icon: <FaBell size={30} />, href: '/super-admin/notifications', color: 'from-red-500 to-red-700' },
]

export default function SuperAdminDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 to-pink-400 p-6">
      <h1 className="text-3xl font-bold mb-8 text-white text-center">Super Admin Dashboard</h1>

      <div className="grid gap-6  grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {dashboardItems.map((item, index) => (
          <DashboardCard key={index} {...item} />
        ))}
      </div>
    </div>
  )
}

function DashboardCard({ title, icon, href, color }) {
  return (
    <Link href={href}>
      <div className={`bg-gradient-to-r ${color} text-white py-6 rounded-xl shadow-lg hover:scale-105 transition transform duration-300 cursor-pointer`}>
        <div className=" flex flex-col items-center">
          <div className=" text-gray-800  rounded-full bg-white p-2.5 mb-2.5">{icon}</div>
          <div className='text-center'>
            <h2 className="text-xl font-semibold">{title}</h2>
            <p className="text-sm">Click to manage</p>
          </div>
        </div>
      </div>
    </Link>
  )
}

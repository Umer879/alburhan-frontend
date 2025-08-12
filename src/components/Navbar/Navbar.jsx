'use client'
import React, { useState } from 'react'
import Link from 'next/link';
import {
    FaBars, FaTimes, FaChevronDown, FaTachometerAlt,
    FaUserShield, FaUniversity, FaUserGraduate,
    FaBookOpen, FaBell, FaSignOutAlt, FaPlus, FaEye
} from 'react-icons/fa'

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [isDropdownOpen, setIsDropdownOpen] = useState(false)

    const toggleSidebar = () => {
        setIsOpen(!isOpen)
        setIsDropdownOpen(false)
    }

    const toggleDropdown = (section) => {
        setIsDropdownOpen(isDropdownOpen === section ? false : section)
    }

    const handleLinkClick = () => {
        setIsOpen(false)
        setIsDropdownOpen(false)
    }

    return (
        <div className="relative">
            {/* Top Navbar */}
            <nav className="flex items-center justify-between px-6 py-4 bg-[#071034] text-white">
                <div className="text-xl font-bold">MyAdmin</div>
                <button onClick={toggleSidebar}>
                    {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                </button>
            </nav>

            {/* Sidebar */}
            <div
                className={`fixed top-0 right-0 h-full w-64 bg-[#071034] shadow-lg z-50 transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                <div className="flex justify-between items-center p-4 border-b font-bold text-lg bg-black text-white">
                    <span>Dashboard Menu</span>
                    <button onClick={toggleSidebar}>
                        <FaTimes className="text-white" />
                    </button>
                </div>

                <ul className="p-4 space-y-4 text-sm">

                    {/* Dashboard */}
                    <li className="flex items-center gap-3 hover:font-semibold cursor-pointer bg-gradient-to-r from-amber-500 to-yellow-500 p-3 font-bold rounded-lg transition duration-300 ease-in-out hover:shadow-md">
                        <Link href="/super-admin/dashboard" onClick={handleLinkClick} className="flex text-white items-center gap-3 w-full">
                            <FaTachometerAlt className="text-white" />
                            Dashboard
                        </Link>
                    </li>


                    {/* Manage Admins */}
                    <li className="my-4">
                        <div
                            className={`flex items-center justify-between p-3 rounded-lg cursor-pointer bg-gradient-to-r from-amber-500 to-yellow-500 text-white shadow-md transition-all duration-300 hover:brightness-110`}
                            onClick={() => toggleDropdown('admins')}
                        >
                            <div className="flex items-center gap-3">
                                <FaUserShield className="text-xl" />
                                <span className="text-base font-medium">Manage Admins</span>
                            </div>
                            <FaChevronDown className={`text-lg transform transition-transform duration-300 ${isDropdownOpen === 'admins' ? 'rotate-180' : ''}`} />
                        </div>
                        <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isDropdownOpen === 'admins' ? 'max-h-40 mt-2' : 'max-h-0'}`}>
                            <ul className="pl-6 space-y-2 bg-gradient-to-r from-lime-500 to-green-500 rounded-lg p-2 shadow-inner">
                                <li className="flex items-center gap-2 p-2 rounded-md transition duration-200 hover:bg-white hover:text-lime-600 cursor-pointer text-white">
                                    <FaPlus />
                                    <Link href="/super-admin/admins/add" onClick={handleLinkClick}>Add Admins</Link>
                                </li>
                                <li className="flex items-center gap-2 p-2 rounded-md transition duration-200 hover:bg-white hover:text-lime-600 cursor-pointer text-white">
                                    <FaEye />
                                    <Link href="/super-admin/admins/" onClick={handleLinkClick}>View Admins</Link>
                                </li>
                            </ul>
                        </div>
                    </li>

                    {/* Manage Campus */}
                    <li className="my-4">
                        <div className={`flex items-center justify-between p-3 rounded-lg cursor-pointer bg-gradient-to-r from-amber-500 to-yellow-500 text-white shadow-md transition-all duration-300 hover:brightness-110`} onClick={() => toggleDropdown('campus')}>
                            <div className="flex items-center gap-3">
                                <FaUniversity className="text-xl" />
                                <span className="text-base font-medium">Manage Campus</span>
                            </div>
                            <FaChevronDown className={`text-lg transform transition-transform duration-300 ${isDropdownOpen === 'campus' ? 'rotate-180' : ''}`} />
                        </div>
                        <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isDropdownOpen === 'campus' ? 'max-h-40 mt-2' : 'max-h-0'}`}>
                            <ul className="pl-6 space-y-2 bg-gradient-to-r from-lime-500 to-green-500 rounded-lg py-2 px-2 shadow-inner">
                                <li className="flex items-center gap-2 p-2 rounded-md transition duration-200 hover:bg-white hover:text-lime-600 cursor-pointer text-white">
                                    <FaPlus />
                                    <Link href="/super-admin/campuses/add" onClick={handleLinkClick}>Add Campus</Link>
                                </li>
                                <li className="flex items-center gap-2 p-2 rounded-md transition duration-200 hover:bg-white hover:text-lime-600 cursor-pointer text-white">
                                    <FaEye />
                                    <Link href="/super-admin/campuses" onClick={handleLinkClick}>View Campus</Link>
                                </li>
                            </ul>
                        </div>
                    </li>

                    {/* Manage Students */}
                    <li className="my-4">
                        <div className={`flex items-center justify-between p-3 rounded-lg cursor-pointer bg-gradient-to-r from-amber-500 to-yellow-500 text-white shadow-md transition-all duration-300 hover:brightness-110`} onClick={() => toggleDropdown('students')}>
                            <div className="flex items-center gap-3">
                                <FaUserGraduate className="text-xl" />
                                <span className="text-base font-medium">Manage Students</span>
                            </div>
                            <FaChevronDown className={`text-lg transform transition-transform duration-300 ${isDropdownOpen === 'students' ? 'rotate-180' : ''}`} />
                        </div>
                        <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isDropdownOpen === 'students' ? 'max-h-40 mt-2' : 'max-h-0'}`}>
                            <ul className="pl-6 space-y-2 bg-gradient-to-r from-lime-500 to-green-500 rounded-lg py-2 px-2 shadow-inner">
                                <li className="flex items-center gap-2 p-2 rounded-md transition duration-200 hover:bg-white hover:text-lime-600 cursor-pointer text-white">
                                    <FaPlus />
                                    <Link href="/super-admin/students/add" onClick={handleLinkClick}>Add Students</Link>
                                </li>
                                <li className="flex items-center gap-2 p-2 rounded-md transition duration-200 hover:bg-white hover:text-lime-600 cursor-pointer text-white">
                                    <FaEye />
                                    <Link href="/super-admin/students" onClick={handleLinkClick}>View Students</Link>
                                </li>
                            </ul>
                        </div>
                    </li>

                    {/* Manage Programs */}
                    <li className="my-4">
                        <div className={`flex items-center justify-between p-3 rounded-lg cursor-pointer bg-gradient-to-r from-amber-500 to-yellow-500 text-white shadow-md transition-all duration-300 hover:brightness-110`} onClick={() => toggleDropdown('programs')}>
                            <div className="flex items-center gap-3">
                                <FaBookOpen className="text-xl" />
                                <span className="text-base font-medium">Manage Programs</span>
                            </div>
                            <FaChevronDown className={`text-lg transform transition-transform duration-300 ${isDropdownOpen === 'programs' ? 'rotate-180' : ''}`} />
                        </div>
                        <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isDropdownOpen === 'programs' ? 'max-h-40 mt-2' : 'max-h-0'}`}>
                            <ul className="pl-6 space-y-2 bg-gradient-to-r from-lime-500 to-green-500 rounded-lg py-2 px-2 shadow-inner">
                                <li className="flex items-center gap-2 p-2 rounded-md transition duration-200 hover:bg-white hover:text-lime-600 cursor-pointer text-white">
                                    <FaPlus />
                                    <Link href="/super-admin/programs/add" onClick={handleLinkClick}>Add Programs</Link>
                                </li>
                                <li className="flex items-center gap-2 p-2 rounded-md transition duration-200 hover:bg-white hover:text-lime-600 cursor-pointer text-white">
                                    <FaEye />
                                    <Link href="/super-admin/programs" onClick={handleLinkClick}>View Programs</Link>
                                </li>
                            </ul>
                        </div>
                    </li>

                    {/* Notifications */}
                    <li className="flex items-center gap-3 hover:font-semibold cursor-pointer bg-gradient-to-r from-amber-500 to-yellow-500 p-3 rounded-lg transition duration-300 ease-in-out hover:shadow-md">
                        <Link href="/super-admin/notifications" onClick={handleLinkClick} className="flex text-white items-center gap-3 w-full">
                            <FaBell className="text-white" />
                            Send Notifications
                        </Link>
                    </li>


                    {/* Logout */}
                    <li className="flex items-center gap-3 bg-gradient-to-r from-amber-500 to-yellow-500 p-3 rounded-lg hover:font-semibold cursor-pointer text-red-500">
                        <Link href="/login" onClick={handleLinkClick} className="flex items-center gap-3 w-full text-red-500">
                            <FaSignOutAlt className="text-red-500" />
                            Logout
                        </Link>
                    </li>
                </ul>
            </div>

            {/* Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-[#676666] opacity-30"
                    onClick={toggleSidebar}
                ></div>
            )}
        </div>
    )
}

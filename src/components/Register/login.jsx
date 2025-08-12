'use client'
import { useState } from 'react';
import Link from 'next/link';
import { FaUser, FaLock, FaEnvelope } from 'react-icons/fa';

export default function RegisterPage() {
  const [role, setRole] = useState('Admin');

  return (
    <div className="min-h-screen flex">
      {/* Left Side */}
      <div className="w-1/2 bg-gradient-to-tr from-purple-500 to-pink-400 text-white p-10 flex flex-col justify-center">
        <h1 className="text-4xl font-bold mb-4">Create Your Account</h1>
        <p className="text-lg">
          Start your journey by signing up. Fill in your details and join us!
        </p>
      </div>

      {/* Right Side */}
      <div className="w-1/2 bg-white flex items-center justify-center px-10">
        <div className="w-full max-w-md">
          {/* Role Switch */}
          <div className="flex justify-center mb-6 gap-4">
            <button
              onClick={() => setRole('Admin')}
              className={`px-4 py-2 rounded-full font-semibold ${
                role === 'Admin' ? 'bg-gradient-to-r from-pink-400 to-purple-500 text-white' : 'bg-gray-200 text-gray-700'
              }`}
            >
              Admin
            </button>
            <button
              onClick={() => setRole('Super-Admin')}
              className={`px-4 py-2 rounded-full font-semibold ${
                role === 'Super-Admin' ? 'bg-gradient-to-r from-pink-400 to-purple-500 text-white' : 'bg-gray-200 text-gray-700'
              }`}
            >
              Super Admin
            </button>
          </div>

          <h2 className="text-center text-lg font-bold mb-6 text-gray-800">REGISTER</h2>

          {/* Name Field */}
          <div className="mb-4 relative">
            <span className="absolute left-3 top-3 text-gray-400">
              <FaUser />
            </span>
            <input
              type="text"
              placeholder="Full Name"
              className="w-full pl-10 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          {/* Email Field */}
          <div className="mb-4 relative">
            <span className="absolute left-3 top-3 text-gray-400">
              <FaEnvelope />
            </span>
            <input
              type="email"
              placeholder="Email"
              className="w-full pl-10 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          {/* Password Field */}
          <div className="mb-4 relative">
            <span className="absolute left-3 top-3 text-gray-400">
              <FaLock />
            </span>
            <input
              type="password"
              placeholder="Password"
              className="w-full pl-10 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          {/* Terms and Privacy */}
          <div className="flex items-center text-sm text-gray-600 mb-4">
            <input type="checkbox" className="mr-2" />
            <span>I agree to the <a href="#" className="text-purple-500 hover:underline">terms and conditions</a></span>
          </div>

          {/* Register Button */}
          <button className="w-full py-2 rounded-full text-white font-semibold bg-gradient-to-r from-pink-400 to-purple-500 hover:opacity-90 transition">
            REGISTER
          </button>

          {/* Already have account link */}
          <p className="text-center text-sm text-gray-600 mt-4">
            Already have an account?{' '}
            <Link href="/login" className="text-purple-500 font-semibold hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

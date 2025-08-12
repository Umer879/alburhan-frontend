'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FaLock, FaEnvelope } from 'react-icons/fa';
import Swal from 'sweetalert2'; // ✅ SweetAlert2
import api from '@/utlis/api'; // ✅ Your Axios instance

export default function LoginPage() {
  const router = useRouter();

  const [credentials, setCredentials] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post('/auth/login', credentials);

      const { token, message } = response.data;
      console.log(response.data);

      // ✅ Save token to localStorage
      localStorage.setItem('token', token);

      // ✅ Show success message
      Swal.fire({
        icon: 'success',
        title: 'Login Successful',
        text: message,
        timer: 1500,
        showConfirmButton: false,
      });

      // ✅ Redirect to dashboard
      router.push('/super-admin/dashboard');
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Login Failed',
        text: error?.response?.data?.message || 'Something went wrong!',
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col sm:flex-row">
      {/* Left Side */}
      <div className="w-full md:w-1/2 bg-gradient-to-tr from-purple-500 to-pink-400 text-white p-10 flex flex-col justify-center">
        <h1 className="text-4xl font-bold mb-4 text-center">Welcome Back</h1>
        <p className="text-lg text-center">Login to continue your journey with us!</p>
      </div>

      {/* Right Side */}
      <div className="w-full md:w-1/2 bg-white flex items-center justify-center px-10">
        <div className="w-full max-w-md">
          <div className="flex justify-center mb-6">
            <button className="px-4 py-2 mt-10 rounded-full font-semibold bg-gradient-to-r from-pink-400 to-purple-500 text-white">
              Super Admin
            </button>
          </div>

          <h2 className="text-center text-lg font-bold mb-6 text-gray-800 uppercase">Login Form</h2>

          {/* Email */}
          <div className="mb-4 relative">
            <span className="absolute left-3 top-3 text-gray-400">
              <FaEnvelope />
            </span>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={credentials.email}
              onChange={handleChange}
              className="w-full pl-10 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          {/* Password */}
          <div className="mb-4 relative">
            <span className="absolute left-3 top-3 text-gray-400">
              <FaLock />
            </span>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={credentials.password}
              onChange={handleChange}
              className="w-full pl-10 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          {/* Terms */}
          <div className="flex items-center text-sm text-gray-600 mb-4">
            <input type="checkbox" className="mr-2" />
            <span>
              I agree to the{' '}
              <a href="#" className="text-purple-500 hover:underline">
                terms and conditions
              </a>
            </span>
          </div>

          {/* Submit */}
          <button
            onClick={handleLogin}
            className="w-full py-2 uppercase rounded-full text-white font-semibold bg-gradient-to-r from-pink-400 to-purple-500 hover:opacity-90 transition"
          >
            Login
          </button>

          {/* Link to Signup */}
          <p className="text-center text-sm text-gray-600 mt-4">
            Don't have an account?{' '}
            <Link href="/register" className="text-purple-500 font-semibold hover:underline">
              Signup
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

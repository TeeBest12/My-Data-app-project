"use client";

import Link from "next/link";
import { User, Mail, Lock, Phone } from "lucide-react";

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-2xl bg-white rounded-[35px] p-8 shadow-2xl">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-5xl font-bold text-gray-900">Sign Up</h1>
            <p className="text-gray-500 mt-3">
              Create an account to start buying data subscriptions.
            </p>
          </div>

          <div className="w-14 h-14 rounded-full bg-gradient-to-r from-red-500 to-orange-400 flex items-center justify-center">
            <span className="text-white text-2xl">📶</span>
          </div>
        </div>

        {/* Form */}
        <form className="space-y-5">
          {/* Full Name */}
          <div className="flex items-center border rounded-2xl px-5 py-4 shadow-sm">
            <User className="text-gray-500 mr-3" size={20} />
            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full outline-none text-gray-700"
            />
          </div>

          {/* Email */}
          <div className="flex items-center border rounded-2xl px-5 py-4 shadow-sm">
            <Mail className="text-gray-500 mr-3" size={20} />
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full outline-none text-gray-700"
            />
          </div>

          {/* Phone */}
          <div className="flex items-center border rounded-2xl px-5 py-4 shadow-sm">
            <Phone className="text-gray-500 mr-3" size={20} />
            <input
              type="tel"
              placeholder="Enter your phone number"
              className="w-full outline-none text-gray-700"
            />
          </div>

          {/* Password */}
          <div className="flex items-center border rounded-2xl px-5 py-4 shadow-sm">
            <Lock className="text-gray-500 mr-3" size={20} />
            <input
              type="password"
              placeholder="Create a password"
              className="w-full outline-none text-gray-700"
            />
          </div>

          {/* Confirm Password */}
          <div className="flex items-center border rounded-2xl px-5 py-4 shadow-sm">
            <Lock className="text-gray-500 mr-3" size={20} />
            <input
              type="password"
              placeholder="Confirm password"
              className="w-full outline-none text-gray-700"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-red-500 to-orange-400 text-white py-4 rounded-2xl text-xl font-semibold hover:opacity-90 transition"
          >
            Create Account
          </button>
        </form>

        {/* Footer */}
        <div className="flex justify-between mt-8 text-blue-500">
          <Link href="/login">Already have an account?</Link>
          <Link href="/login">Sign In</Link>
        </div>
      </div>
    </div>
  );
}
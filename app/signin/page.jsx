"use client";

import Link from "next/link";
import { User, Lock } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-2xl bg-white rounded-[35px] p-8 shadow-2xl">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-5xl font-bold text-gray-900">
              Sign In
            </h1>
            <p className="text-gray-500 mt-3">
              Login to your account to access our services.
            </p>
          </div>

          <div className="w-14 h-14 rounded-full bg-gradient-to-r from-red-500 to-orange-400 flex items-center justify-center">
            <span className="text-white text-xl">📶</span>
          </div>
        </div>

        {/* Form */}
        <form className="space-y-5">
          {/* Username */}
          <div className="flex items-center border rounded-2xl px-5 py-4 shadow-sm">
            <User className="text-gray-500 mr-3" size={20} />
            <input
              type="text"
              placeholder="Enter your username"
              className="w-full outline-none text-gray-700"
            />
          </div>

          {/* Password */}
          <div className="flex items-center border rounded-2xl px-5 py-4 shadow-sm">
            <Lock className="text-gray-500 mr-3" size={20} />
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full outline-none text-gray-700"
            />
          </div>

          {/* Remember Me */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-600">
              <input type="checkbox" />
              Remember me
            </label>

            <Link
              href="/forgot-password"
              className="text-blue-500 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-red-500 to-orange-400 text-white py-4 rounded-2xl text-xl font-semibold hover:opacity-90 transition"
          >
            Login
          </button>
        </form>

        {/* Footer */}
        <div className="mt-8 text-center">
          <span className="text-gray-600">
            Don't have an account?{" "}
          </span>
          <Link
            href="/signup"
            className="text-blue-500 hover:underline"
          >
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
}
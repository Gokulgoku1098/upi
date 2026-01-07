import React from "react";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200">
      <div className="bg-white/80 backdrop-blur-md shadow-2xl rounded-2xl p-8 w-[90%] max-w-md">
        <h1 className="text-3xl font-bold text-center text-purple-700 mb-6">
          Login
        </h1>
        <p className="text-center text-gray-500 mb-8">
          Login to continue to your account
        </p>

        <form className="space-y-5">
          <div>
            <label className="block text-gray-600 font-medium mb-2">
              Email / UPI ID
            </label>
            <input
              type="text"
              placeholder="example@upi"
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-gray-600 font-medium mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-purple-700 text-white font-semibold py-3 rounded-xl shadow-md hover:bg-purple-800 transition"
          >
            Login
          </button>
        </form>

        <div className="text-center mt-6 text-sm text-gray-600">
          Don’t have an account?{" "}
          <a href="#" className="text-purple-700 font-medium hover:underline">
            Sign up
          </a>
        </div>
      </div>
    </div>
  );
}

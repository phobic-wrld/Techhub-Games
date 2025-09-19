import React, { useState } from "react";
import axios from "axios";

const AdminSignin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login", // ✅ use your backend instead of vercel
        { email, password }
      );

      console.log("✅ Admin signin response:", response.data);

      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
        window.location.href = "/admin/dashboard";
      } else {
        setError("Login failed. Please try again.");
      }
    } catch (err) {
      console.error("❌ Admin signin error:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Server error. Try again later.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl w-full max-w-md border border-white/20">
        <h2 className="text-2xl font-bold text-center text-white mb-6">
          Admin Sign In
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />

          <input
            type="password"
            placeholder="Admin Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />

          <button
            type="submit"
            className="w-full py-2 rounded-lg bg-pink-600 text-white font-semibold hover:bg-pink-700 transition"
          >
            Sign In
          </button>

          {error && (
            <p className="text-red-400 text-sm text-center mt-2">{error}</p>
          )}
        </form>
      </div>
    </div>
  );
};

export default AdminSignin;

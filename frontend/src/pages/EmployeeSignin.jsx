import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const EmployeeSignin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    let pressedKeys = "";

    const handleKeyPress = (e) => {
      // Ignore typing inside inputs
      const tag = e.target.tagName.toLowerCase();
      if (tag === "input" || tag === "textarea") return;

      pressedKeys += e.key.toLowerCase();

      if (pressedKeys.includes("employee")) {
        navigate("/employee/signin");
        pressedKeys = "";
      }

      // reset if too long
      if (pressedKeys.length > 20) pressedKeys = "";
    };

    window.addEventListener("keypress", handleKeyPress);
    return () => window.removeEventListener("keypress", handleKeyPress);
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const response = await axios.post(
        "http://localhost:5000/api/employee/login",
        { email, password }
      );
      if (response.data.token) {
        localStorage.setItem("employeeToken", response.data.token);
        window.location.href = "/employee/dashboard";
      } else {
        setError("Login failed. Please try again.");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Server error. Try again later.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl w-full max-w-md border border-white/20">
        <h2 className="text-2xl font-bold text-center text-white mb-6">Employee Sign In</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Employee Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
          <input
            type="password"
            placeholder="Employee Password"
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
          {error && <p className="text-red-400 text-sm text-center mt-2">{error}</p>}
        </form>
      </div>
    </div>
  );
};

export default EmployeeSignin;

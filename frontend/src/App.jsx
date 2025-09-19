// src/App.jsx
import React, { Suspense, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useNavigate, Navigate } from "react-router-dom";
import { RecoilRoot } from "recoil";
import "./index.css";

// ✅ Lazy-loaded pages
const AdminDashboard = React.lazy(() => import("./pages/Admindashboard"));
const AdminSignin = React.lazy(() => import("./pages/AdminSignin"));
const SignIn = React.lazy(() => import("./pages/Signin"));
const Signup = React.lazy(() => import("./pages/Signup"));
const LandingPage = React.lazy(() => import("./pages/LandingPage"));
const Dashboard = React.lazy(() => import("./pages/Dashboard"));
const PaymentPage = React.lazy(() => import("./pages/PaymentPage"));

// Detect secret keyboard input for admin access
function KeyboardDetector() {
  const navigate = useNavigate();
  const [, setKeySequence] = useState("");

  useEffect(() => {
    const handleKeyDown = (e) => {
      setKeySequence((prev) => {
        const newSequence = (prev + e.key).slice(-5);
        if (newSequence.toLowerCase().includes("admin")) {
          setKeySequence("");
          localStorage.clear(); // reset admin session if needed
          navigate("/admin/signin");
        }
        return newSequence;
      });
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [navigate]);

  return null;
}

// Protect routes that require authentication
function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/signin" replace />;
}

function AppRoutes() {
  return (
    <>
      <KeyboardDetector />
      <Routes>
        {/* 🌍 Public routes */}
        <Route
          path="/"
          element={
            <Suspense fallback={<LoadingAnimation />}>
              <LandingPage />
            </Suspense>
          }
        />
        <Route
          path="/signin"
          element={
            <Suspense fallback={<LoadingAnimation />}>
              <SignIn />
            </Suspense>
          }
        />
        <Route
          path="/signup"
          element={
            <Suspense fallback={<LoadingAnimation />}>
              <Signup />
            </Suspense>
          }
        />

        {/* 👤 User Dashboard */}
        <Route
          path="/dashboard"
          element={
            <Suspense fallback={<LoadingAnimation />}>
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            </Suspense>
          }
        />

        {/* 👑 Admin routes */}
        <Route
          path="/admin/signin"
          element={
            <Suspense fallback={<LoadingAnimation />}>
              <AdminSignin />
            </Suspense>
          }
        />
        <Route
          path="/admin/dashboard"
          element={
            <Suspense fallback={<LoadingAnimation />}>
              <PrivateRoute>
                <AdminDashboard />
              </PrivateRoute>
            </Suspense>
          }
        />

        {/* 💳 Payments */}
        <Route
          path="/payment/:eventId"
          element={
            <Suspense fallback={<LoadingAnimation />}>
              <PrivateRoute>
                <PaymentPage />
              </PrivateRoute>
            </Suspense>
          }
        />
      </Routes>
    </>
  );
}

function App() {
  return (
    <RecoilRoot>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
      <Footer />
    </RecoilRoot>
  );
}

// 🌐 Footer
function Footer() {
  return (
    <footer className="py-12 bg-black/90 border-t border-gray-800 text-gray-400">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-6 md:mb-0">
            <span className="font-extrabold text-3xl tracking-wide text-gray-200 drop-shadow-[0_0_10px_#00f7ff]">
              Games<span className="text-[#00ff99]">Tech</span>Hub
            </span>
          </div>
          <div className="flex flex-wrap gap-8 mb-6 md:mb-0 justify-center">
            <a href="#events" className="hover:text-white transition-colors">Events</a>
            <a href="#tournaments" className="hover:text-white transition-colors">Tournaments</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
          <div className="flex gap-4">
            <a href="https://discord.gg/" className="text-gray-400 hover:text-[#7289da] transition-colors">
              <i className="fa-brands fa-discord text-xl"></i>
            </a>
            <a href="https://twitter.com/" className="text-gray-400 hover:text-[#1da1f2] transition-colors">
              <i className="fa-brands fa-twitter text-xl"></i>
            </a>
            <a href="https://github.com/" className="text-gray-400 hover:text-white transition-colors">
              <i className="fa-brands fa-github text-xl"></i>
            </a>
          </div>
        </div>
        <div className="text-gray-500 text-sm text-center flex items-center space-x-1 mt-8">
          <span>Made with</span>
          <span className="text-pink-500 animate-pulse text-lg">♥</span>
          <span>for gamers & techies worldwide</span>
        </div>
      </div>
    </footer>
  );
}

// ⏳ Loading animation
function LoadingAnimation() {
  return (
    <div className="flex justify-center items-center h-screen bg-black">
      <div className="relative w-16 h-16">
        <div className="w-full h-full border-4 border-[#00ff99] border-t-transparent rounded-full animate-spin"></div>
        <span className="absolute inset-0 flex items-center justify-center text-[#00ff99] font-bold text-sm tracking-wider">
          GTH
        </span>
      </div>
    </div>
  );
}

export default App;

/* eslint-disable react-refresh/only-export-components */
import { createRoot } from "react-dom/client";
import { RecoilRoot } from "recoil";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./index.css";
import App from "./App.jsx";

const LoadingScreen = () => (
  <motion.div
    className="fixed inset-0 bg-gradient-to-br from-black via-gray-900 to-[#0b1020] flex flex-col items-center justify-center text-white overflow-hidden"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.6 }}
    aria-label="Loading screen"
  >
    {/* Background glows */}
    <motion.div
      className="absolute -top-20 -left-20 h-80 w-80 rounded-full blur-3xl"
      style={{ background: "radial-gradient(circle, rgba(0,255,153,.25), transparent 60%)" }}
      animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
      transition={{ duration: 6, repeat: Infinity, repeatType: "reverse" }}
    />
    <motion.div
      className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full blur-3xl"
      style={{ background: "radial-gradient(circle, rgba(168,85,247,.25), transparent 60%)" }}
      animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.45, 0.25] }}
      transition={{ duration: 7, repeat: Infinity, repeatType: "reverse" }}
    />

    {/* Logo + spinner ring */}
    <div className="relative mb-6">
      <div className="absolute inset-0 -m-3 rounded-full border-4 border-transparent border-t-[#00ff99]/60 animate-spin" />
      <motion.img
        src="/gametech-logo.svg"              // <- replace with your logo file
        alt="GamesTechHub Logo"
        className="h-16 w-16 drop-shadow-[0_0_12px_rgba(0,255,153,0.5)]"
        initial={{ scale: 0.6, opacity: 0, rotate: -10 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        onError={(e) => { e.currentTarget.src = "/vite.svg"; }}
      />
    </div>

    {/* Brand */}
    <motion.h1
      className="text-3xl font-extrabold tracking-wide"
      initial={{ y: 16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.25, duration: 0.6, ease: "easeOut" }}
    >
      <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00ff99] via-cyan-400 to-fuchsia-500">
        GamesTechHub
      </span>
    </motion.h1>

    {/* Tagline */}
    <motion.p
      className="text-sm mt-2 text-gray-300"
      initial={{ y: 16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.45, duration: 0.6, ease: "easeOut" }}
    >
      Events for gamers & builders
    </motion.p>

    {/* Loading hint */}
    <motion.div
      className="mt-6 text-xs uppercase tracking-[0.3em] text-gray-400"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 0.4, 1] }}
      transition={{ delay: 0.8, duration: 1.4, repeat: Infinity }}
    >
      Loading…
    </motion.div>
  </motion.div>
);

const Root = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3000); // keep your 3s splash
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {isLoading ? (
        <LoadingScreen key="loading" />
      ) : (
        <motion.div
          key="app"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <App />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

createRoot(document.getElementById("root")).render(
  <RecoilRoot>
    <Root />
  </RecoilRoot>
);

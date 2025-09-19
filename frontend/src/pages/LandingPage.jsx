import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigateTo = useNavigate();

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  const features = [
    {
      title: "Gaming Tournaments",
      image: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=800&q=80",
      description: "Compete in esports tournaments and casual matches with gamers worldwide.",
    },
    {
      title: "Tech Workshops",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Learn coding, cybersecurity, AI, and cutting-edge technologies from experts.",
    },
    {
      title: "Hackathons",
      image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Collaborate, innovate, and build solutions in 24–48 hour hackathons.",
    },
    {
      title: "Smart Reminders",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Stay on track with event reminders and never miss out again.",
    },
  ];

  const steps = [
    {
      step: "01",
      title: "Create an Account",
      description: "Sign up in seconds and set up your gamer or tech profile.",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80",
    },
    {
      step: "02",
      title: "Browse Events",
      description: "Find gaming tournaments, hackathons, and workshops near you or online.",
      image: "https://images.unsplash.com/photo-1529101091764-c3526daf38fe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      step: "03",
      title: "Register & Play",
      description: "Join events with one click and receive instant reminders.",
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Navbar */}
      <motion.nav
        className="fixed w-full z-50 bg-black/70 backdrop-blur-md border-b border-purple-500/30 shadow-lg"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <img src="/vite.svg" alt="GameTech Hub Logo" className="h-8 w-8" />
            <span className="font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 drop-shadow-lg">
              GameTech Hub
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-300 hover:text-pink-500 font-medium">Features</a>
            <a href="#how-it-works" className="text-gray-300 hover:text-purple-400 font-medium">How It Works</a>
            <button
              onClick={() => navigateTo("/signin")}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 text-white px-5 py-2 rounded-lg font-medium transition-all shadow-md"
            >
              Sign In
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative pt-28 pb-20 bg-black overflow-hidden">
        
        <img
          src="https://images.unsplash.com/photo-1566345984367-fa2ba5cedc17?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHNwYWNlfGVufDB8fDB8fHww"
          alt="Galaxy Background"
          className="absolute inset-0 w-full h-full object-cover opacity-150 z-0"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-gray-900/80 to-black z-10" />

        
       
        {/* Hero content */}
        <div className="container mx-auto px-6 relative z-40 text-center">
          <motion.h1
            className="text-4xl md:text-6xl font-extrabold leading-tight mb-6 drop-shadow-lg"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Your Gateway to
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400">
              {" "}Gaming & Tech
            </span> Events
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Discover tournaments, hackathons, and workshops — all in one futuristic hub.
          </motion.p>
          <motion.button
            onClick={() => navigateTo("/signup")}
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 text-white px-8 py-3 rounded-lg font-semibold text-lg shadow-lg"
            whileHover={{ scale: 1.05 }}
          >
            🚀 Get Started
          </motion.button>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-950">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
            ✨ Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                className="group relative bg-gray-900 rounded-xl shadow-md hover:shadow-xl overflow-hidden border border-purple-500/20 hover:border-pink-500/40 transition-all"
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                transition={{ duration: 0.6 }}
              >
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="h-40 w-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-pink-400">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-black">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
            ⚡ How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {steps.map((step) => (
              <motion.div
                key={step.step}
                className="bg-gray-900 rounded-xl shadow-md hover:shadow-xl overflow-hidden border border-cyan-500/20 hover:border-purple-500/40 transition-all text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <img
                  src={step.image}
                  alt={step.title}
                  className="h-40 w-full object-cover"
                />
                <div className="p-6">
                  <div className="w-12 h-12 mx-auto rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-lg font-bold mb-4 shadow-md">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-cyan-400">{step.title}</h3>
                  <p className="text-gray-400">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      
      {/* CTA Section */}
      <section className="relative py-20 bg-black/90 overflow-hidden">
        <div className="relative z-10 flex justify-center">
          <motion.div
            className="bg-black/70 backdrop-blur-lg rounded-2xl px-8 py-12 max-w-sm text-center shadow-lg"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.h2
              className="text-2xl md:text-3xl font-extrabold text-white mb-4 drop-shadow-lg"
            >
               Ready to <span className="text-cyan-300">Level Up</span> Your Journey?
            </motion.h2>

            <motion.p
              className="text-md text-white/90 mb-6"
            >
              Join the <span className="text-pink-300 font-semibold">GameTech Hub</span> 
              and never miss a tournament, hackathon, or workshop again!
            </motion.p>

            <motion.button
              onClick={() => navigateTo("/signup")}
              className="bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 px-6 py-3 rounded-xl font-semibold text-white shadow-md
                         transition-all hover:scale-105 hover:shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Join Now – It’s Free 🎮
            </motion.button>
          </motion.div>
        </div>
      </section>

    </div>
  );
}

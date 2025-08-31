import React, { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";

import { useTyping } from "./hooks/useTyping";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import FAQSection from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackgroundBeamsWithCollision from "./components/BackgroundBeams";

// ✅ Social icons
import { FaGithub, FaLinkedin, FaWhatsapp  } from "react-icons/fa";

export default function App() {
  const [dark, setDark] = useState(() =>
    window.matchMedia?.("(prefers-color-scheme: dark)").matches
  );
  const typing = useTyping(
    ["I am a Web Developer", "I build websites that convert", "I craft UI & delightful UX"],
    100,
    1000
  );

  const projects = useMemo(
    () => [
      { id: 1, title: "Project One", desc: "A SaaS landing page with RB design.", color: "from-purple-400 to-pink-400" },
      { id: 2, title: "Project Two", desc: "Realtime chat app used for support.", color: "from-green-400 to-teal-400" },
      { id: 3, title: "Project Three", desc: "Analytics dashboard with charts.", color: "from-yellow-300 to-orange-400" },
      { id: 4, title: "Project Four", desc: "E-commerce prototype and payments.", color: "from-indigo-400 to-violet-500" },
      { id: 5, title: "Project Five", desc: "Open-source React components.", color: "from-red-300 to-rose-400" },
    ],
    []
  );

  const [activeCells, setActiveCells] = useState([]);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    const interval = setInterval(() => {
      const picks = new Set();
      while (picks.size < 3) picks.add(Math.floor(Math.random() * 12));
      setActiveCells([...picks]);
      setTimeout(() => setActiveCells([]), 1600);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[color:var(--bg)] text-[color:var(--text)] transition-colors duration-300 relative overflow-hidden">
      {/* 🔥 Background Beams */}
      <BackgroundBeamsWithCollision />

      {/* ✅ Sticky Social Bar */}
      <motion.div
      initial={{ opacity: 0, x: 80 }}   // start from right
      animate={{ opacity: 1, x: 0 }}    // slide in
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-1/3 right-4 flex flex-col gap-4 z-50"
    >
        <a href="https://github.com/Aaditi415" target="_blank" rel="noopener noreferrer"
           className="p-3 rounded-full bg-[color:var(--card)] border border-gray-500 hover:border-white transition">
          <FaGithub size={22} />
        </a>
        <a href="https://linkedin.com/in/aaditi-parmar" target="_blank" rel="noopener noreferrer"
           className="p-3 rounded-full bg-[color:var(--card)] border border-gray-500 hover:border-sky-400 transition">
          <FaLinkedin size={22} className="text-sky-400" />
        </a>
        <a
          href="https://wa.me/9923123066" 
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 rounded-full bg-[color:var(--card)] border border-gray-500 hover:border-green-500 transition"
        >
          <FaWhatsapp size={22} className="text-green-500" />
        </a>
        
      </motion.div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-10">
        <Navbar dark={dark} setDark={setDark} />
        <Hero typing={typing} />
        <About />
        <Projects projects={projects} />
        <Experience />
        <Skills activeCells={activeCells} />
        <FAQSection />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

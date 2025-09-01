import { useState } from 'react'; 
import { useScrollDirection } from "../hooks/useScrollDirection";

import { motion,AnimatePresence } from 'framer-motion';
import { FiDownload, FiMail, FiArrowRight } from 'react-icons/fi';


export default function Contact() {
    const [btn1hovered, btn1setHovered] = useState(false);
    const [hovered, setHovered] = useState(false);
    const item = {
      hidden: { opacity: 0, y: 20 },
      show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
    };
    const scrollDir = useScrollDirection();


  return (

    <motion.div
      initial={{ opacity: 0, y: scrollDir === "down" ? 100 : -100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <header id="contact" className="pt-5 pb-6 text-center">
      <motion.div initial={{opacity:0, y:12}} animate={{opacity:1, y:0}} transition={{delay:0.15}} className="text-base text-center">
          <span className="relative inline-block rounded-full p-[2px] bg-gradient-to-r from-indigo-500 to-purple-500 mb-4">
            <span className="block rounded-full px-5 py-2 bg-[color:var(--bg)] text-[color:var(--text)]">
              Contact Us
            </span>
          </span>  
        </motion.div>
        {/* Heading */}
          <motion.h2
            variants={item}
            className="text-4xl md:text-5xl font-extrabold inline-block"
          >
            Get In Touch
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "5rem" }}
              transition={{ duration: 0.6 }}
              className="h-1 bg-gradient-to-r from-indigo-400 to-purple-500 mt-3 rounded-full mx-auto"
            />
          </motion.h2>

      

        <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.35}} className="mt-6 text-lg md:text-xl">
          <p className="mt-4 max-w-2xl mx-auto text-lg text-[color:var(--text)]">I build modern, responsive websites and web apps focused on performance and delightful UI.</p>

          <div className="mt-6 flex items-center justify-center gap-4">
            <motion.a
              href="/src/assets/Aaditi-Parmar-Resume.pdf"
              target='_blank'
              className="group relative flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-500 hover:border-indigo-500 hover:bg-transparent text-white px-4 py-2 rounded shadow-lg overflow-hidden text-base"
              onHoverStart={() => setHovered(true)}
              onHoverEnd={() => setHovered(false)}
            >
              <AnimatePresence mode="wait">
                {!hovered ? (
                  <motion.span
                    key="mail"
                    initial={{ x: 0, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -30, opacity: 0 }}
                    transition={{ duration: 0.20 }}
                    className="flex items-center gap-2"
                  >
                    <FiDownload/>
                    <span>Download Resume</span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="arrow"
                    initial={{ x: 30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 30, opacity: 0 }}
                    transition={{ duration: 0.20 }}
                    className="flex items-center gap-2"
                  >
                    <span>Download Resume</span>
                    <FiArrowRight />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.a>
            <motion.a
              href="tel:+919923123066"
              className="group relative flex items-center gap-2 border-2 border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400 hover:text-white hover:bg-gradient-to-r hover:from-indigo-600 hover:to-purple-600 transition-all px-4 py-2 rounded text-base"
              onHoverStart={() => btn1setHovered(true)}
              onHoverEnd={() => btn1setHovered(false)}
            >
              <AnimatePresence mode="wait">
                {!btn1hovered ? (
                  <motion.span
                    key="mail"
                    initial={{ x: 0, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -30, opacity: 0 }}
                    transition={{ duration: 0.20 }}
                    className="flex items-center gap-2"
                  >
                    <FiMail />
                    <span>Hire Me</span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="arrow"
                    initial={{ x: 30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 30, opacity: 0 }}
                    transition={{ duration: 0.20 }}
                    className="flex items-center gap-2"
                  >
                    <span>Hire Me</span>
                    <FiArrowRight />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.a>
          </div>
        </motion.div>
      </header>
    </motion.div>
  )
}

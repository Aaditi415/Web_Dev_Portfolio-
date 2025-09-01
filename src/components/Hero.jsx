import { useState } from 'react'; 

import { motion,AnimatePresence } from 'framer-motion';
import { FiGrid , FiMail, FiArrowRight } from 'react-icons/fi';
import { useScrollDirection } from "../hooks/useScrollDirection";


export default function Hero({ typing }) {
    const [btn1hovered, btn1setHovered] = useState(false);
    const [hovered, setHovered] = useState(false);
    const scrollDir = useScrollDirection();

  return (
    <motion.div
      initial={{ opacity: 0, y: scrollDir === "down" ? 100 : -100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >

      <header id="home" className="pt-26 pb-6 text-center">
        <motion.span initial={{opacity:0, y:12}} animate={{opacity:1, y:0}} transition={{delay:0.15}} className="text-base">
          <span className="relative inline-block rounded-full p-[2px] bg-gradient-to-r from-indigo-500 to-purple-500">
            <span className="block rounded-full px-5 py-2 bg-[color:var(--bg)] text-[color:var(--text)]">
              Web Developer & Designer
            </span>
          </span>  
        </motion.span>

        <motion.h1 initial={{opacity:0, y:12}} animate={{opacity:1, y:0}} transition={{delay:0.15}} className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mt-5">
          <span>👋 I'm</span><span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500"> Aaditi Parmar</span>
        </motion.h1>

        <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.35}} className="mt-6 text-lg md:text-xl">
          <span className="mt-2 text-4xl md:text-3xl font-medium typing-caret">{typing.text}{typing.blink ? '' : ''}</span>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-[color:var(--text)]">I build modern, responsive websites and web apps focused on performance and delightful UI.</p>

          <div className="mt-6 flex items-center justify-center gap-4">
            <motion.a
              href="#projects"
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
                    <FiGrid  />
                    <span>Learn More</span>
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
                    <span>Learn More</span>
                    <FiArrowRight />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.a>
            <motion.a
              href="#contact"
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
                    <span>Get In Touch</span>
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
                    <span>Get In Touch</span>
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

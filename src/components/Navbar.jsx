import { useState,useEffect } from 'react'; 
import { motion, AnimatePresence } from 'framer-motion';
import { FiSun, FiMoon, FiMail, FiArrowRight, FiMenu } from 'react-icons/fi';

export default function Navbar({ dark, setDark }) {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Track scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10); // add threshold
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Home','About Me','Projects','Experience','FAQs'];

  // Simple fade variants
  const fadeVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
  };

  return (
    <nav 
      className="flex items-center justify-around  py-4 lg:px-25 sm:px-0 fixed top-0 left-0 w-full z-50 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: scrolled ? 1 : 0.9 }} // fade effect
      transition={{ duration: 0.3 }}
      style={{ backgroundColor: scrolled ? 'bg-[color-var(--bg)]]' : 'transparent' }}
    >

      {/* Logo */}
      <div className="flex items-center gap-3">
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="bg-gradient-to-tr from-purple-500 to-indigo-400 p-2 rounded-full shadow-md"
        >
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white font-bold text-lg">AP</div>
        </motion.div>
        <div className="hidden md:block font-semibold text-xl">Aaditi Parmar</div>
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex gap-6 text-sm font-medium">
        {navLinks.map(link => (
          <motion.a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="text-lg"
            variants={fadeVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.3 }}
          >
            {link}
          </motion.a>
        ))}
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3">
        {/* Dark Mode Button */}
        <motion.button
          onClick={() => setDark(d => !d)}
          whileTap={{ scale: 0.9 }}
          className="p-2 rounded-lg hover:shadow-lg transition-shadow cursor-pointer"
        >
          {dark ? <FiSun /> : <FiMoon />}
        </motion.button>

        {/* Hire Me Button */}
        <div className="hidden md:flex items-center">
          <motion.a
            href="#contact"
            className="group relative flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-2 rounded shadow-lg overflow-hidden"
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

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <motion.button
            onClick={() => setMobileMenu(s => !s)}
            whileTap={{ scale: 0.9 }}
            className="p-2 rounded-lg"
          >
            <FiMenu />
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[color:var(--card)] p-4 rounded-lg shadow-lg mt-2 absolute w-full left-0"
          >
            <motion.div className="flex flex-col gap-3 mt-35">
              {['Home','About','Projects','Experience','Skills','FAQs','Hire Me'].map(link => (
                <motion.a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {link}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

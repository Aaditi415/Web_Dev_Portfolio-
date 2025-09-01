import {  FiGithub,FiMail,FiLinkedin  } from "react-icons/fi";
import{FaWhatsapp}from "react-icons/fa";
import { useScrollDirection } from "../hooks/useScrollDirection";
import { motion, AnimatePresence } from 'framer-motion';

export default function Footer() {
      const scrollDir = useScrollDirection();

  return (
    <motion.div
      initial={{ opacity: 0, y: scrollDir === "down" ? 100 : -100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <footer className="pt-8 text-center text-sm">
        <div className="flex items-center justify-center gap-4">
          <a href="https://github.com/Aaditi415" target="_blank" className="inline-flex items-center gap-2"> <FiGithub /> GitHub</a>
          <a href="mailto:aaditiparmar415@gmail.com" target="_blank" className="inline-flex items-center gap-2"> <FiMail /> Email</a>
          <a href="https://linkedin.com/in/aaditi-parmar" target="_blank" className="inline-flex items-center gap-2"> <FiLinkedin /> Linkedin</a>
          <a href="https://wa.me/9923123066" target="_blank" className="inline-flex items-center gap-2"> <FaWhatsapp /> Whatsapp</a>
        </div>
        <div className="mt-4 text-slate-500">© {new Date().getFullYear()} Aaditi. All rights reserved.</div>
      </footer>
    </motion.div>
  )
}

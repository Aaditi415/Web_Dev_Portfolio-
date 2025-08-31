import {  FiGithub,FiMail,FiLinkedin  } from "react-icons/fi";
import{FaWhatsapp}from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="pt-8 text-center text-sm">
      <div className="flex items-center justify-center gap-4">
        <a href="#" className="inline-flex items-center gap-2"> <FiGithub /> GitHub</a>
        <a href="#" className="inline-flex items-center gap-2"> <FiMail /> Email</a>
        <a href="#" className="inline-flex items-center gap-2"> <FiLinkedin /> Linkedin</a>
        <a href="#" className="inline-flex items-center gap-2"> <FaWhatsapp /> Whatsapp</a>
      </div>
      <div className="mt-4 text-slate-500">© {new Date().getFullYear()} Aaditi. All rights reserved.</div>
    </footer>
  )
}

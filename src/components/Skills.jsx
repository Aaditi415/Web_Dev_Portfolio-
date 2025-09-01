import { motion } from "framer-motion";

import { FaReact, FaNode, FaGitAlt } from "react-icons/fa";
import {
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiWordpress,
  SiShopify,
  SiBootstrap,
  SiTailwindcss,
  SiPhp,
} from "react-icons/si";
import { FiSearch } from "react-icons/fi";
import { useScrollDirection } from "../hooks/useScrollDirection";

export default function Skills({ activeCells }) {
  const skills = [
    { name: "React", icon: <FaReact size={40} className="text-sky-400" />, color: "sky-400" },
    { name: "Node.js", icon: <FaNode size={40} className="text-green-500" />, color: "green-500" },
    { name: "HTML", icon: <SiHtml5 size={40} className="text-orange-500" />, color: "orange-500" },
    { name: "CSS", icon: <SiCss3 size={40} className="text-blue-500" />, color: "blue-500" },
    { name: "JavaScript", icon: <SiJavascript size={40} className="text-yellow-400" />, color: "yellow-400" },
    { name: "Git", icon: <FaGitAlt size={40} className="text-red-500" />, color: "red-500" },
    { name: "WordPress", icon: <SiWordpress size={40} className="text-gray-300" />, color: "gray-300" },
    { name: "Shopify", icon: <SiShopify size={40} className="text-green-600" />, color: "green-600" },
    { name: "Bootstrap", icon: <SiBootstrap size={40} className="text-violet-600" />, color: "violet-600" },
    { name: "Tailwind", icon: <SiTailwindcss size={40} className="text-cyan-400" />, color: "cyan-400" },
    { name: "PHP", icon: <SiPhp size={40} className="text-violet-500" />, color: "violet-500" },
    { name: "SEO", icon: <FiSearch size={40} className="text-amber-500" />, color: "amber-500" },
  ];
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
    <section id="skills" className="py-12 text-center">
      <motion.div initial={{opacity:0, y:12}} animate={{opacity:1, y:0}} transition={{delay:0.15}} className="text-base text-center">
        <span className="relative inline-block rounded-full p-[2px] bg-gradient-to-r from-indigo-500 to-purple-500 mb-4">
          <span className="block rounded-full px-5 py-2 bg-[color:var(--bg)] text-[color:var(--text)]">
            Skills
          </span>
        </span>  
      </motion.div>
      <motion.h2
          variants={item}
          className="text-4xl md:text-5xl font-extrabold inline-block"
        >
          What I Do Best
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "5rem" }}
            transition={{ duration: 0.6 }}
            className="h-1 bg-gradient-to-r from-indigo-400 to-purple-500 mt-3 rounded-full mx-auto"
          />
        </motion.h2>
      {/* Logo grid */}
      <div className="mt-6 grid grid-cols-3 md:grid-cols-6 gap-6">
        {skills.map((s) => (
          <div
            key={s.name}
            className={`
              flex flex-col items-center p-4 rounded-xl 
              bg-[var(--card)] border border-gray-600 shadow 
              grayscale hover:grayscale-0 hover:scale-105 
              transition-all duration-300
              hover:border-${s.color}
            `}
          >
            <div>{s.icon}</div>
            <div className="mt-2 text-sm">{s.name}</div>
          </div>
        ))}
      </div>

     
    </section>
    </motion.div>
  );
}

import { motion } from "framer-motion";
import { useScrollDirection } from "../hooks/useScrollDirection";

export default function Experience() {
  const items = [
    { 
      title: "Bachelor in Computer Science", 
      date: "2022 — 2023", 
      desc: "Graduated with First Class with Distinction in Computer Science.", 
      location: "Sir Parshurambhau College, Pune" 
    },
    { 
      title: "Web Developer", 
      date: "Dec 2023 — Jun 2025", 
      desc: "Worked on building dynamic websites, ensuring responsive design, and optimizing performance for large-scale projects.", 
      location: "Dream International, Pune" 
    },
    { 
      title: "Freelance Web Developer", 
      date: "2025 — Present", 
      desc: "Collaborated with global clients on custom websites, e-commerce solutions, and portfolio projects. Specialized in clean UI/UX and modern JavaScript frameworks.", 
      location: "Remote / Global" 
    },
  ];

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.3 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
  };
    const scrollDir = useScrollDirection();


  return (
    <motion.div
      initial={{ opacity: 0, y: scrollDir === "down" ? 100 : -100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <section id="experience" className="py-12 bg-[color:var(--bg)]">
        {/* Heading */}
        <motion.div initial={{opacity:0, y:12}} animate={{opacity:1, y:0}} transition={{delay:0.15}} className="text-base text-center">
          <span className="relative inline-block rounded-full p-[2px] bg-gradient-to-r from-indigo-500 to-purple-500 mb-4">
            <span className="block rounded-full px-5 py-2 bg-[color:var(--bg)] text-[color:var(--text)]">
              Experience
            </span>
          </span>  
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-center text-[color:var(--text)]"
        >
          My Journey
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "6rem" }}
            transition={{ duration: 0.7 }}
            className="h-1 bg-gradient-to-r from-indigo-400 to-purple-500 mt-3 rounded-full mx-auto"
          />
        </motion.h2>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          className="relative mt-12 max-w-4xl mx-auto"
        >
          {/* Animated vertical line */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-indigo-400 to-purple-500 rounded-full"
          />

          <div className="space-y-6">
            {items.map((item, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className={`relative flex flex-col md:flex-row items-start md:items-center ${
                  idx % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Animated marker with pulse */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-gradient-to-r from-indigo-400 to-purple-500 shadow-lg"
                >
                  <motion.span
                    animate={{ scale: [1, 1.5, 1], opacity: [0.7, 0, 0.7] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="absolute inset-0 rounded-full bg-indigo-400/30"
                  />
                </motion.div>

                {/* Card */}
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 1, boxShadow: "0 25px 35px rgba(0,0,0,0.2)" }}
                  className={`w-full md:w-100 p-6 rounded-xl bg-[color:var(--card)] border border-transparent hover:border-gradient-to-r from-indigo-400 to-purple-500 shadow-lg transition-all duration-300 ${
                    idx % 2 === 0 ? "md:mr-auto md:ml-8" : "md:ml-auto md:mr-8"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-lg text-[color:var(--text)]">{item.title}</h3>
                    <span className="text-sm text-[color-var(--text)]">{item.date}</span>
                  </div>
                  <div className="text-sm italic text-[color-var(--text)] mt-1">{item.location}</div>
                  <p className="mt-3 text-[color:var(--text)] leading-relaxed">{item.desc}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
    </motion.div>
  );
}

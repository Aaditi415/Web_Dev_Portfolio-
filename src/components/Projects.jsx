import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FiGithub } from "react-icons/fi";
import { useState } from "react";
import { useScrollDirection } from "../hooks/useScrollDirection";

function WobbleCard({ children }) {
  const [isHovering, setIsHovering] = useState(false);

  // Track mouse X & Y
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth spring motion
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  // Map to rotation
  const rotateX = useTransform(springY, [-50, 50], [10, -10]);
  const rotateY = useTransform(springX, [-50, 50], [-10, 10]);

  // Handle mouse movement inside card
  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;
    x.set(offsetX);
    y.set(offsetY);
  }

  // Reset when leaving
  function handleMouseLeave() {
    setIsHovering(false);
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      className="relative p-4 rounded-2xl shadow-md bg-[color:var(--card)] overflow-hidden"
      style={{
        rotateX,
        rotateY,
        scale: isHovering ? 1.05 : 1,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={handleMouseLeave}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
    >
      {/* Spotlight Effect */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          background: useTransform(
            [springX, springY],
            ([latestX, latestY]) =>
              `radial-gradient(600px circle at ${latestX + 150}px ${
                latestY + 150
              }px, rgba(255,255,255,0.12), transparent 80%)`
          ),
        }}
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

export default function Projects({ projects }) {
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
      <section id="projects" className="py-12 relative text-center">
        <motion.span initial={{opacity:0, y:12}} animate={{opacity:1, y:0}} transition={{delay:0.15}} className="text-base">
            <span className="relative inline-block rounded-full p-[2px] bg-gradient-to-r from-indigo-500 to-purple-500 mb-4">
              <span className="block rounded-full px-5 py-2 bg-[color:var(--bg)] text-[color:var(--text)]">
              Projects
              </span>
            </span>  
          </motion.span>
        <motion.h2
          variants={item}
          className="text-4xl md:text-5xl font-extrabold block  text-center"
        >
          Things I’ve Built
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "5rem" }}
            transition={{ duration: 0.6 }}
            className="h-1 bg-gradient-to-r from-indigo-400 to-purple-500 mt-3 rounded-full mx-auto"
          />
        </motion.h2>

        {/* First row (3 cards) */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {projects.slice(0, 3).map((p) => (
            <WobbleCard key={p.id}>
              <div
                className={`h-40 rounded-md bg-gradient-to-br ${p.color} bg-opacity-80 flex items-end p-4 text-white`}
              >
                <div className="font-bold">{p.title}</div>
              </div>
              <div className="mt-4">
                <h3 className="font-semibold">{p.title}</h3>
                <p className="text-sm mt-2 text-[color:var(--text)]">{p.desc}</p>
                <a
                  className="inline-flex items-center  gap-2 mt-3 text-sm"
                  href="#"
                >
                  <FiGithub /> View on GitHub
                </a>
              </div>
            </WobbleCard>
          ))}
        </div>

        {/* Second row (2 cards) */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          {projects.slice(3).map((p) => (
            <WobbleCard key={p.id}>
              <div
                className={`h-40 rounded-md bg-gradient-to-br ${p.color} bg-opacity-80 flex items-end p-4 text-white`}
              >
                <div className="font-bold">{p.title}</div>
              </div>
              <div className="mt-4">
                <h3 className="font-semibold">{p.title}</h3>
                <p className="text-sm mt-2 text-[color:var(--text)]">{p.desc}</p>
                <a
                  className="inline-flex items-center gap-2 mt-3 text-sm"
                  href="#"
                >
                  <FiGithub /> View on GitHub
                </a>
              </div>
            </WobbleCard>
          ))}
        </div>
      </section>
    </motion.div>
  );
}

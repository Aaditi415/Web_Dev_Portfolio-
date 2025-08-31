import React from "react";
import { motion } from "framer-motion";


const COLORS = [
  "from-indigo-500/40 to-transparent",
  "from-pink-500/40 to-transparent",
  "from-blue-500/40 to-transparent",
  "from-green-500/40 to-transparent",
  "from-yellow-500/40 to-transparent"
];

function Beam() {
  const lanes = [ "20%", "40%", "60%", "80%" ]; // 4 fixed vertical lines

  return (
    
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 12 }).map((_, i) => {
        const delay = i * 2; // stagger start times
        return (
          <motion.div
            key={i}
            className="absolute w-[1px] h-[100px] bg-gradient-to-b from-gray-100/10 to-purple-500/0"
            style={{ left: lanes[i % lanes.length], top: "-500px" }}
            initial={{ y: "-500px", opacity: 0 }}
            animate={{
              y: "120vh",
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 20,   // slow fall
              delay,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        );
      })}

    </div>

  );
}




export default function BackgroundBeams() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 20 }).map((_, i) => (
        <Beam
          key={i}
          delay={i * 100}
          color={COLORS[i % COLORS.length]}
        />
      ))}
    </div>
  );
}

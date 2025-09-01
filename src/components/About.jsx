import { motion } from "framer-motion";
import { useScrollDirection } from "../hooks/useScrollDirection";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25, // delay between child animations
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function About() {
    const scrollDir = useScrollDirection();

  return (
     <motion.div
      initial={{ opacity: 0, y: scrollDir === "down" ? 100 : -100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <section id="about me" className="py-12 text-center  relative">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-4xl mx-auto px-4"
        >
          

          <motion.span initial={{opacity:0, y:12}} animate={{opacity:1, y:0}} transition={{delay:0.15}} className="text-base mb-8">
            <span className="relative inline-block rounded-full p-[2px] bg-gradient-to-r from-indigo-500 to-purple-500">
              <span className="block rounded-full px-5 py-2 bg-[color:var(--bg)] text-[color:var(--text)]">
                About Me
              </span>
            </span>  
          </motion.span>
          {/* Heading */}
          <motion.h2
            variants={item}
            className="block text-4xl md:text-5xl font-extrabold mt-4"
          >
            Who I Am?
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "5rem" }}
              transition={{ duration: 0.6 }}
              className="h-1 bg-gradient-to-r from-indigo-400 to-purple-500 mt-3 rounded-full mx-auto"
            />
          </motion.h2>

          {/* Paragraph */}
          <motion.p
            variants={item}
            className="mt-6 text-[color:var(--text)] max-w-3xl mx-auto text-lg leading-relaxed"
          >
            I began my professional journey as a
            <span className="font-semibold text-indigo-500"> Web Developer</span>,
            where I worked on{" "}
            <span className="font-medium">WordPress websites</span>, handled{" "}
            <strong>third-party integrations</strong>, and contributed to a wide
            range of client projects. During this time, I also took on
            <span className="font-semibold"> leadership responsibilities</span>,
            guiding team members and ensuring projects were delivered with quality
            and on time.
            <br />
            <br />
            After leaving the company, I shifted my focus toward{" "}
            <span className="font-medium">modern web applications</span>, building
            projects using <strong>React and npm packages</strong>. This
            transition gave me hands-on experience in crafting scalable,
            performant, and user-friendly applications beyond traditional
            websites.
            <br />
            <br />
            With <strong>1.5 years of experience</strong>, I bring both technical
            expertise and collaboration skills. I am a{" "}
            <span className="font-semibold">quick learner</span> who adapts
            rapidly to new technologies, and I am passionate about delivering
            solutions that combine performance, accessibility, and a delightful
            user experience.
            <br /><br />
            <span className="text-slate-500">#WebDeveloper #WordPress #React #Frontend #Leadership #QuickLearner</span>
          </motion.p>
        </motion.div>
      </section>
    </motion.div>
  );
}

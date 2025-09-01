import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollDirection } from "../hooks/useScrollDirection";


// Individual FAQ component
export function FAQ({ question, children, isOpen, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-[color:var(--card)] p-4 rounded-lg shadow hover:shadow-lg transition-shadow duration-300"
    >
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center focus:outline-none  cursor-pointer"
      >
        <div className="text-left font-medium text-[color:var(--text)]">{question}</div>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          className="text-xl text-[color:var(--text)]"
        >
          +
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-3 text-[color:var(--text)]"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>

      

    </motion.div>
  );
}

export default function FAQSection() {
  const faqs = [
    {
      question: "What technologies do you specialize in?",
      answer: "I work primarily with React, Next.js, Node.js, TailwindCSS, and Framer Motion to build modern web applications."
    },
    {
      question: "Can you build responsive websites?",
      answer: "Absolutely! All my projects are fully responsive, optimized for mobile, tablet, and desktop screens."
    },
    {
      question: "Do you offer freelance services?",
      answer: "Yes, I take on freelance projects, ranging from small landing pages to full-scale web applications."
    },
    {
      question: "How do you handle project timelines?",
      answer: "I provide clear milestones and regular updates to ensure the project stays on track and meets deadlines."
    },
    {
      question: "Do you provide post-launch support?",
      answer: "Yes! I offer maintenance, updates, and bug fixes after deployment to ensure your website runs smoothly."
    },
    {
      question: "Can you improve an existing website?",
      answer: "Definitely. I can refactor, optimize performance, enhance UI/UX, and add modern features to your current website."
    },
  {
      question: "Which WordPress services do you offer?",
      answer: "I provide full WordPress development including custom themes, plugins, e-commerce integration, and website optimization."
    },
    {
      question: "Can you customize WordPress themes?",
      answer: "Absolutely! I can modify existing themes or create custom designs that match your brand."
    },
  
    {
      question: "How do you ensure website speed and performance?",
      answer: "I optimize images, implement caching, minify CSS/JS, and follow best practices to ensure fast-loading websites."
    },
 
  
  ]
// State to track which FAQ is open
  const [openIndex, setOpenIndex] = useState(null);
  const scrollDir = useScrollDirection();


  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.2 } },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: scrollDir === "down" ? 100 : -100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <section id="faqs" className="py-12 bg-animated">
        <motion.div initial={{opacity:0, y:12}} animate={{opacity:1, y:0}} transition={{delay:0.15}} className="text-base text-center">
          <span className="relative inline-block rounded-full p-[2px] bg-gradient-to-r from-indigo-500 to-purple-500 mb-4">
            <span className="block rounded-full px-5 py-2 bg-[color:var(--bg)] text-[color:var(--text)]">
              FAQs
            </span>
          </span>  
        </motion.div>
        {/* Heading */}

        <motion.h2
          variants={item}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-center text-[color:var(--text)]"
        >
          In Case You’re Wondering
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "5rem" }}
            transition={{ duration: 0.6 }}
            className="h-1 bg-gradient-to-r from-indigo-400 to-purple-500 mt-3 rounded-full mx-auto"
          />
        </motion.h2>

        {/* FAQ Items */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          className="mt-8 space-y-4 max-w-2xl mx-auto"
        >
          {faqs.map((faq, idx) => (
            <motion.div key={idx} variants={item}>
              <FAQ
                question={faq.question}
                isOpen={openIndex === idx}
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              >
                {faq.answer}
              </FAQ>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </motion.div>
  );
}
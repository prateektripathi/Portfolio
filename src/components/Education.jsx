import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const Education = () => {
  return (
    <motion.section 
      id="education" 
      className="py-24"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <h2 className="section-heading">Education</h2>
      <div className="space-y-8">
        {portfolioData.education.map((edu, index) => (
          <motion.div 
            key={index} 
            className="bg-slate-100 dark:bg-[#112240] p-6 rounded-lg shadow-lg"
            variants={itemVariants}
          >
            <div className="flex flex-col sm:flex-row justify-between sm:items-center">
              <h3 className="text-xl font-bold text-slate-800 dark:text-[#ccd6f6]">{edu.degree}</h3>
              <p className="text-md text-sky-500 dark:text-[#64ffda] mt-1 sm:mt-0">{edu.duration}</p>
            </div>
            <p className="text-lg text-slate-600 dark:text-[#8892b0] mt-1">{edu.institution}</p>
            <p className="text-md text-slate-600 dark:text-[#8892b0] mt-1">{edu.details}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Education;
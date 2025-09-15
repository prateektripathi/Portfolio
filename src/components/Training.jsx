import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const Training = () => {
  return (
    <motion.section 
      id="training" 
      className="py-24"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <h2 className="section-heading">Training & Courses</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {portfolioData.training.map((item, index) => (
          <motion.div 
            key={index} 
            className="bg-slate-100 dark:bg-[#112240] p-6 rounded-lg shadow-lg text-center"
            variants={itemVariants}
          >
            <h3 className="text-xl font-bold text-slate-800 dark:text-[#ccd6f6]">{item.course}</h3>
            <p className="text-md text-sky-500 dark:text-[#64ffda] mt-2">{item.provider}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Training;
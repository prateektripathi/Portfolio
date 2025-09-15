import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data';

const About = () => {
  return (
    <motion.section 
      id="about" 
      className="py-24"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ staggerChildren: 0.5 }}
    >
      <h2 className="section-heading">About Me</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
        
        {/* About Text */}
        <motion.div 
          className="md:col-span-2"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          <p className="text-lg text-slate-600 dark:text-[#8892b0] leading-relaxed">
            {portfolioData.about.description}
          </p>
        </motion.div>

        {/* Profile Image */}
        <motion.div 
          className="relative w-64 h-64 mx-auto"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          <div className="absolute inset-0 rounded-lg bg-sky-500/30 dark:bg-[#64ffda]/30 transform rotate-3 transition-transform duration-300 hover:rotate-0"></div>
          <img 
            src={portfolioData.about.photoUrl} 
            alt={portfolioData.name} 
            className="relative w-full h-full object-cover rounded-lg shadow-2xl"
          />
        </motion.div>
      </div>
    </motion.section>
  );
};

export default About;


import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from "../data.jsx";

const Experience = () => {
  return (
    <motion.section 
      id="experience" 
      className="py-24"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <h2 className="section-heading">My Experience</h2>
      <div className="relative border-l-2 border-sky-200 dark:border-slate-700">
        {portfolioData.experience.map((job, index) => (
          <motion.div 
            key={index} 
            className="mb-10 ml-6"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <span className="absolute flex items-center justify-center w-6 h-6 bg-sky-200 rounded-full -left-3 ring-8 ring-white dark:ring-slate-900 dark:bg-sky-900">
              <svg className="w-2.5 h-2.5 text-sky-800 dark:text-sky-300" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                <path d="M20 4a2 2 0 0 0-2-2h-2V1a1 1 0 0 0-2 0v1h-3V1a1 1 0 0 0-2 0v1H6V1a1 1 0 0 0-2 0v1H2a2 2 0 0 0-2 2v2h20V4Z M0 18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8H0v10Zm5-8h10a1 1 0 0 1 0 2H5a1 1 0 0 1 0-2Z"/>
              </svg>
            </span>
            <h3 className="flex items-center mb-1 text-lg font-semibold text-slate-900 dark:text-white">
              {job.role} at <span className="text-sky-500 dark:text-[#64ffda] ml-2">{job.company}</span>
            </h3>
            <time className="block mb-2 text-sm font-normal leading-none text-slate-500 dark:text-slate-400">{job.duration} - {job.location}</time>
            <ul className="list-disc list-inside space-y-2">
              {job.description.map((point, i) => (
                <li key={i} className="text-base font-normal text-slate-600 dark:text-slate-400">{point}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Experience;

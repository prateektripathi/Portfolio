import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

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
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Projects = () => {
  return (
    <motion.section 
      id="projects" 
      className="py-24"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      <h2 className="section-heading">My Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {portfolioData.projects.map((project, index) => (
          <motion.div 
            key={index}
            className={`rounded-lg shadow-lg overflow-hidden flex flex-col group transition-all duration-300 
              ${project.highlight 
                ? "bg-gradient-to-br from-sky-100 via-white to-sky-200 dark:from-[#0a192f] dark:via-[#112240] dark:to-[#0a192f] border-2 border-sky-400 shadow-sky-300 dark:shadow-sky-600" 
                : "bg-slate-100 dark:bg-[#112240]"}`}
            variants={itemVariants}
            whileHover={{ scale: 1.03 }}
          >
            <div className="p-6 flex-grow">
              <div className="flex justify-between items-center mb-4">
                <h3 className={`text-xl font-bold transition-colors duration-300 
                  ${project.highlight 
                    ? "text-sky-700 dark:text-[#64ffda]" 
                    : "text-slate-800 dark:text-[#ccd6f6] group-hover:text-sky-500 dark:group-hover:text-[#64ffda]"}`}>
                  {project.title}
                </h3>
                <div className="flex space-x-4 text-2xl text-slate-600 dark:text-[#8892b0]">
                  {project.githubUrl && (
                    <motion.a 
                      href={project.githubUrl} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="hover:text-sky-500 dark:hover:text-[#64ffda] transition-transform duration-300 hover:-translate-y-1"
                      whileHover={{ scale: 1.1 }}
                      aria-label="GitHub repository"
                    >
                      <FiGithub />
                    </motion.a>
                  )}
                  {project.liveUrl && (
                    <motion.a 
                      href={project.liveUrl} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="hover:text-sky-500 dark:hover:text-[#64ffda] transition-transform duration-300 hover:-translate-y-1"
                      whileHover={{ scale: 1.1 }}
                      aria-label="Live demo"
                    >
                      <FiExternalLink />
                    </motion.a>
                  )}
                </div>
              </div>
              <p className="text-slate-600 dark:text-[#8892b0] mb-4 flex-grow">
                {project.description}
              </p>
            </div>
            <div className={`p-6 ${project.highlight ? "bg-sky-50 dark:bg-[#0f253f]" : "bg-slate-200/50 dark:bg-[#0a192f]/50"}`}>
              <ul className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <li key={tech} className="text-xs font-mono text-sky-600 dark:text-[#64ffda] bg-sky-100 dark:bg-[#1f2a48] px-2 py-1 rounded">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Projects;

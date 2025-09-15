import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaPython, FaHtml5, FaCss3Alt, FaJsSquare, FaGitAlt } from "react-icons/fa";
import { SiMongodb, SiTailwindcss, SiExpress, SiFirebase, SiGithub, SiPostman } from "react-icons/si";

const skills = [
  { name: "React", icon: <FaReact className="text-sky-500 text-5xl transition-transform duration-300 group-hover:scale-110" /> },
  { name: "Node.js", icon: <FaNodeJs className="text-green-600 text-5xl transition-transform duration-300 group-hover:scale-110" /> },
  { name: "MongoDB", icon: <SiMongodb className="text-green-500 text-5xl transition-transform duration-300 group-hover:scale-110" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-teal-400 text-5xl transition-transform duration-300 group-hover:scale-110" /> },
  { name: "JavaScript", icon: <FaJsSquare className="text-yellow-400 text-5xl transition-transform duration-300 group-hover:scale-110" /> },
  { name: "Python", icon: <FaPython className="text-blue-400 text-5xl transition-transform duration-300 group-hover:scale-110" /> },
  { name: "HTML5", icon: <FaHtml5 className="text-orange-500 text-5xl transition-transform duration-300 group-hover:scale-110" /> },
  { name: "CSS3", icon: <FaCss3Alt className="text-blue-600 text-5xl transition-transform duration-300 group-hover:scale-110" /> },
  { name: "Express.js", icon: <SiExpress className="text-gray-800 dark:text-gray-300 text-5xl transition-transform duration-300 group-hover:scale-110" /> },
  { name: "Postman", icon: <SiPostman className="text-orange-500 text-5xl transition-transform duration-300 group-hover:scale-110" /> }, // ✅ Postman added
  { name: "Git", icon: <FaGitAlt className="text-orange-600 text-5xl transition-transform duration-300 group-hover:scale-110" /> },
  { name: "GitHub", icon: <SiGithub className="text-gray-800 dark:text-gray-300 text-5xl transition-transform duration-300 group-hover:scale-110" /> },
];

const Skills = () => {
  return (
    <motion.section 
      id="skills" 
      className="py-24"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="section-heading">Technologies I Use</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 sm:gap-8">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="group flex flex-col items-center justify-center p-4 bg-slate-100 dark:bg-[#112240] rounded-lg shadow-md 
                       transform transition duration-300 hover:shadow-xl cursor-pointer hover-tilt"
          >
            {skill.icon}
            <p className="mt-3 font-semibold text-slate-700 dark:text-slate-300 text-center">{skill.name}</p>
          </div>
        ))}
      </div>
    </motion.section>
  );
};

export default Skills;


import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../contexts/ThemeContext.jsx"; // ✅ FIXED


const Loader = () => {
  const { theme } = useTheme();
  const strokeColor = theme === 'dark' ? '#64ffda' : '#0ea5e9';

  const svgVariants = {
    hidden: { opacity: 0, pathLength: 0 },
    visible: { 
      opacity: 1, 
      pathLength: 1,
      transition: { 
        duration: 1.5,
        ease: "easeInOut"
      } 
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white dark:bg-slate-900 z-50">
      <motion.svg
        width="100"
        height="100"
        viewBox="0 0 100 100"
        initial="hidden"
        animate="visible"
      >
        <motion.path
          d="M 20,20 L 20,80 L 50,80 L 50,55 Q 50,20 80,20"
          stroke={strokeColor}
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          variants={svgVariants}
        />
        <motion.path
          d="M 80,50 L 50,50"
          stroke={strokeColor}
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          variants={svgVariants}
          custom={1} // custom delay if needed
        />
      </motion.svg>
    </div>
  );
};

export default Loader;

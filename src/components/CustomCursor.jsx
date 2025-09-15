import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      if (e.target.closest('a, button, input, textarea, .cursor-hover-item')) {
        setIsHovering(true);
      }
    };
    
    const handleMouseOut = (e) => {
      if (e.target.closest('a, button, input, textarea, .cursor-hover-item')) {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    document.body.addEventListener('mouseover', handleMouseOver);
    document.body.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      document.body.removeEventListener('mouseover', handleMouseOver);
      document.body.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  const cursorVariants = {
    default: {
      scale: 1,
      borderWidth: '2px',
      backgroundColor: 'transparent',
    },
    hover: {
      scale: 1.5,
      borderWidth: '0px',
      backgroundColor: theme === 'dark' ? 'rgba(100, 255, 218, 0.2)' : 'rgba(14, 165, 233, 0.2)',
    },
  };

  return (
    <div className="hidden lg:block"> {/* Hide on smaller screens for better usability */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 rounded-full z-[9999] transform -translate-x-1/2 -translate-y-1/2 border-sky-500 dark:border-[#64ffda]"
        style={{
          width: 40,
          height: 40,
          x: mousePosition.x,
          y: mousePosition.y,
        }}
        variants={cursorVariants}
        animate={isHovering ? 'hover' : 'default'}
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      />
      <motion.div
        className="pointer-events-none fixed top-0 left-0 rounded-full z-[9999] transform -translate-x-1/2 -translate-y-1/2 bg-sky-500 dark:bg-[#64ffda]"
        style={{
          width: 8,
          height: 8,
          x: mousePosition.x,
          y: mousePosition.y,
        }}
        transition={{ type: 'spring', stiffness: 800, damping: 20 }}
      />
    </div>
  );
};

export default CustomCursor;
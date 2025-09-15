
import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { FaBars, FaTimes } from 'react-icons/fa';
import ThemeSwitcher from './ThemeSwitcher.jsx';
import { portfolioData } from "../data.jsx";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { to: "about", text: "About" },
    { to: "skills", text: "Skills" },
    { to: "projects", text: "Projects" },
    { to: "experience", text: "Experience" },
    { to: "education", text: "Education" },
    { to: "training", text: "Training" },
    { to: "contact", text: "Contact" },
  ];

  const handleScroll = () => {
    if (window.scrollY > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-md' : 'bg-transparent'}`}>
      <nav className="container mx-auto px-6 md:px-12 lg:px-24 py-4 flex justify-between items-center">
        <Link to="home" smooth={true} duration={500} className="text-2xl font-bold text-sky-500 dark:text-[#64ffda] cursor-pointer">
          {portfolioData.name.split(' ').map(n => n[0]).join('')}
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              smooth={true}
              duration={500}
              offset={-80}
              className="font-mono text-slate-700 dark:text-slate-300 hover:text-sky-500 dark:hover:text-[#64ffda] cursor-pointer transition-colors duration-300"
            >
              {link.text}
            </Link>
          ))}
          <ThemeSwitcher />
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden flex items-center gap-4">
            <ThemeSwitcher />
            <button onClick={() => setIsOpen(!isOpen)} className="text-2xl text-slate-800 dark:text-slate-300">
                {isOpen ? <FaTimes /> : <FaBars />}
            </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`md:hidden fixed top-0 right-0 h-full w-2/3 bg-white dark:bg-slate-900 shadow-xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex justify-end p-6">
            <button onClick={() => setIsOpen(false)} className="text-3xl text-slate-800 dark:text-slate-300">
                <FaTimes />
            </button>
        </div>
        <div className="flex flex-col items-center justify-center h-full space-y-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              smooth={true}
              duration={500}
              offset={-80}
              onClick={() => setIsOpen(false)}
              className="text-xl font-mono text-slate-700 dark:text-slate-300 hover:text-sky-500 dark:hover:text-[#64ffda] cursor-pointer"
            >
              {link.text}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Navbar;

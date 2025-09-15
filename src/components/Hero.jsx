import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Link } from 'react-scroll';
import { portfolioData } from '../data';

const Hero = () => {
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const isFirstVisit = localStorage.getItem('hasVisited') !== 'true';
    if (isFirstVisit) {
      setHasAnimated(true);
      localStorage.setItem('hasVisited', 'true');
    }
  }, []);

  return (
    <section
      id="home"
      className="min-h-[calc(100vh-80px)] flex items-center justify-center py-20"
    >
      <div className="text-center md:text-left">
        <h1 className="text-xl md:text-2xl text-sky-500 dark:text-[#64ffda] mb-4">
          Hi, my name is
        </h1>

        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-slate-800 dark:text-[#ccd6f6] mb-4">
          {portfolioData.name}.
        </h2>

        {/* ✅ Animate only when in view */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={hasAnimated ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 2, ease: 'easeOut' }}
          className="mb-8"
        >
          <h3 className="text-3xl md:text-5xl lg:text-6xl font-bold text-slate-600 dark:text-[#8892b0]">
            I am a{' '}
            <span className="text-sky-500 dark:text-[#64ffda]">
              <TypeAnimation
                sequence={[
                  portfolioData.titles[0], 1500, // first title
                  portfolioData.titles[1], 1500, // second title
                  portfolioData.titles[2], 1500, // third title
                ]}
                wrapper="span"
                speed={50}
                repeat={0} // ✅ will stop after one cycle
              />
            </span>
          </h3>
        </motion.div>

        <p className="text-lg text-slate-600 dark:text-[#8892b0] max-w-xl mb-12">
          I'm a passionate {portfolioData.role} with expertise in building scalable and user-friendly web applications. I love turning complex problems into simple, beautiful, and intuitive designs.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <a
            href={portfolioData.about.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Download Resume
          </a>

          <Link
            to="contact"
            smooth={true}
            duration={500}
            offset={-80}
            className="btn-secondary"
          >
            Contact Me
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;

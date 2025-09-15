import React from 'react';
import { portfolioData } from '../data';

const Footer = () => {
  return (
    <footer className="py-6 text-center text-slate-600 dark:text-[#8892b0]">
      <div className="container mx-auto">
        <p>Designed & Built by {portfolioData.name}</p>
        <p className="text-sm mt-1">
          &copy; {new Date().getFullYear()}. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
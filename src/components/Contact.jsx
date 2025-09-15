import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data';
import { FaLinkedin, FaGithub, FaWhatsapp, FaEnvelope } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('Message sent successfully!');
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setFormStatus(''), 5000);
  };

  // Pre-fill messages using form data
  const emailSubject = encodeURIComponent(`Hello Prateek from ${formData.name || ''}`);
  const emailBody = encodeURIComponent(
    `Hi Prateek,\n\nMy name is ${formData.name || ''}.\nYou can contact me at ${formData.email || ''}.\n\n${formData.message || ''}`
  );
  const whatsappMessage = encodeURIComponent(
    `Hi Prateek, My name is ${formData.name || ''}. You can contact me at ${formData.email || ''}. ${formData.message || ''}`
  );

  return (
    <motion.section 
      id="contact" 
      className="py-24"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8 }}
    >
      <div className="text-center">
        <h2 className="text-xl font-semibold text-sky-500 dark:text-[#64ffda] mb-2">What's Next?</h2>
        <h3 className="section-heading justify-center !pl-0">Get In Touch</h3>
        <p className="text-slate-600 dark:text-[#8892b0] max-w-2xl mx-auto mb-12">
          I'm currently open to new opportunities and my inbox is always open. Whether you have a question, a proposal, or just want to say hi, I'll get back to you!
        </p>
      </div>

      <form 
        onSubmit={handleSubmit}
        className="max-w-xl mx-auto"
      >
        <div className="mb-4">
          <input 
            type="text" 
            id="name" 
            name="name" 
            placeholder="Your Name" 
            required 
            className="form-input"
            value={formData.name}
            onChange={handleChange}
          />
        </div>
        <div className="mb-4">
          <input 
            type="email" 
            id="email" 
            name="email" 
            placeholder="Your Email" 
            required 
            className="form-input"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        <div className="mb-6">
          <textarea 
            id="message" 
            name="message" 
            rows="4" 
            placeholder="Your Message" 
            required 
            className="form-input"
            value={formData.message}
            onChange={handleChange}
          ></textarea>
        </div>
        <div className="text-center">
          <button type="submit" className="btn-primary text-lg w-full sm:w-auto">
            Send Message
          </button>
        </div>
        {formStatus && (
          <p className="mt-4 text-center text-green-500">{formStatus}</p>
        )}
      </form>

      {/* Social Icons */}
      <div className="flex justify-center space-x-6 mt-16 text-3xl text-slate-600 dark:text-[#8892b0]">
        {/* GitHub */}
        <a 
          href="https://github.com/prateektripathi" 
          target="_blank" 
          rel="noreferrer" 
          className="hover:text-sky-500 dark:hover:text-[#64ffda] hover:-translate-y-1 transition-all duration-300" 
          aria-label="GitHub Profile"
        >
          <FaGithub />
        </a>

        {/* LinkedIn */}
        <a 
          href="https://www.linkedin.com/in/prateek-tripathi-816915230" 
          target="_blank" 
          rel="noreferrer" 
          className="hover:text-yellow-500 dark:hover:text-[#64ffda] hover:-translate-y-1 transition-all duration-300" 
          aria-label="LinkedIn Profile"
        >
          <FaLinkedin />
        </a>

        {/* Email with pre-filled subject & body */}
        <a 
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${portfolioData.contact.email}&su=${emailSubject}&body=${emailBody}`} 
          target="_blank"
          rel="noreferrer"
          className="hover:text-red-500 hover:-translate-y-1 transition-all duration-300" 
          aria-label="Email"
        >
          <FaEnvelope />
        </a>

        {/* WhatsApp with pre-filled message */}
        <a 
          href={`https://wa.me/918737958685?text=${whatsappMessage}`} 
          target="_blank" 
          rel="noreferrer" 
          className="hover:text-green-500 hover:-translate-y-1 transition-all duration-300" 
          aria-label="WhatsApp Chat"
        >
          <FaWhatsapp />
        </a>
      </div>
    </motion.section>
  );
};

export default Contact;

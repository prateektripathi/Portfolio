import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenerativeAI } from "@google/generative-ai";
import { FaPaperPlane, FaTimes, FaRobot } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData, portfolioDataString } from "../data.jsx";
import { useTheme } from "../contexts/ThemeContext.jsx";

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chatModel, setChatModel] = useState(null);

  const { theme } = useTheme();
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Initialize Gemini Model
  useEffect(() => {
    try {
      const apiKey = import.meta.env.VITE_API_KEY;
      if (!apiKey) {
        console.error("VITE_API_KEY is not set in the .env file.");
        return;
      }

      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

      setChatModel(model);

      setMessages([{
        role: 'model',
        text: `Hello! I'm Prateek's AI assistant. Feel free to ask me anything about his skills, projects, or experience.`
      }]);

    } catch (error) {
      console.error("Failed to initialize AI Assistant:", error);
      setMessages([{
        role: 'model',
        text: `Sorry, the AI assistant could not be loaded. Please check the API key and configuration.`
      }]);
    }
  }, []);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading || !chatModel) return;

    const userMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const prompt = `
You are Prateek Tripathi's AI assistant. 
Answer only using this portfolio data:
${portfolioDataString}

User: ${userMessage.text}
`;

      const result = await chatModel.generateContentStream(prompt);

      let modelResponse = '';
      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      for await (const chunk of result.stream) {
        const chunkText = chunk.text();
        modelResponse += chunkText;
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1].text = modelResponse;
          return newMessages;
        });
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setMessages(prev => [...prev, { role: 'model', text: 'Sorry, I encountered an error. Please try again.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const modalVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 120, damping: 15 } },
    exit: { opacity: 0, y: 50, scale: 0.9, transition: { duration: 0.2 } }
  };

  const fabVariants = {
    hidden: { scale: 0 },
    visible: { scale: 1, transition: { delay: 0.5, type: 'spring' } }
  }

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        variants={fabVariants}
        initial="hidden"
        animate="visible"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-sky-500 text-white rounded-full shadow-2xl flex items-center justify-center z-50"
        aria-label="Open AI Assistant"
      >
        <FaRobot size={28} />
      </motion.button>

      {/* Chat Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed bottom-24 right-6 w-[90vw] max-w-md h-[70vh] max-h-[600px] bg-white dark:bg-slate-800 rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden"
          >
            {/* Header */}
            <header className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <FaRobot className="text-sky-500" size={20} />
                <h3 className="font-bold text-lg text-slate-800 dark:text-white">AI Assistant</h3>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700">
                <FaTimes className="text-slate-600 dark:text-slate-300" />
              </button>
            </header>

            {/* Chat Body */}
            <div className="flex-1 p-4 overflow-y-auto">
              <div className="flex flex-col gap-4">
                {messages.map((msg, index) => (
                  <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] p-3 rounded-2xl ${msg.role === 'user'
                        ? 'bg-sky-500 text-white rounded-br-none'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-bl-none'}`}>
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="max-w-[80%] p-3 rounded-2xl bg-slate-200 dark:bg-slate-700 rounded-bl-none flex items-center gap-2">
                      <span className="h-2 w-2 bg-sky-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                      <span className="h-2 w-2 bg-sky-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                      <span className="h-2 w-2 bg-sky-500 rounded-full animate-bounce"></span>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-200 dark:border-slate-700">
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about my skills..."
                  className="w-full pl-4 pr-12 py-3 bg-slate-100 dark:bg-slate-700 rounded-full outline-none focus:ring-2 focus:ring-sky-500"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-sky-500 text-white rounded-full disabled:bg-slate-400"
                  disabled={isLoading || !input.trim()}
                >
                  <FaPaperPlane />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIAssistant;

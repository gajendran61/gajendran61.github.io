import React, { useEffect, useState } from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Footer: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="w-full border-t border-white/5 bg-background/50 backdrop-blur-sm py-12 relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Author details */}
        <div className="text-center md:text-left">
          <p className="text-sm text-text-secondary">
            Designed & Developed by
          </p>
          <h4 className="text-base font-bold text-text-primary mt-1 font-display tracking-wider">
            GAJENDRAN K
          </h4>
        </div>

        {/* Copyright */}
        <div className="text-xs text-text-secondary text-center">
          &copy; {new Date().getFullYear()} All rights reserved.
        </div>

        {/* Social contacts links */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/GajendranK"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full border border-white/10 hover:border-primary-accent/40 bg-white/2 hover:bg-primary-accent/15 text-text-secondary hover:text-text-primary transition-all cursor-pointer"
            aria-label="GitHub Profile"
          >
            <Github size={18} />
          </a>
          <a
            href="https://linkedin.com/in/gajendran-k"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full border border-white/10 hover:border-primary-accent/40 bg-white/2 hover:bg-primary-accent/15 text-text-secondary hover:text-text-primary transition-all cursor-pointer"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="mailto:gajendran.k.aiml@gmail.com"
            className="p-2.5 rounded-full border border-white/10 hover:border-primary-accent/40 bg-white/2 hover:bg-primary-accent/15 text-text-secondary hover:text-text-primary transition-all cursor-pointer"
            aria-label="Email Address"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>

      {/* Floating Scroll to Top button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            onClick={scrollToTop}
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            className="fixed bottom-6 left-6 z-40 w-11 h-11 rounded-full bg-gradient-to-r from-primary-accent to-secondary-accent text-white flex items-center justify-center shadow-lg hover:opacity-90 transition-opacity cursor-pointer border border-white/10"
            aria-label="Scroll to Top"
            whileHover={{ y: -4 }}
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
};
export default Footer;

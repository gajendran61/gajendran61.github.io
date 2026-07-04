import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowRight, Download, Send } from 'lucide-react';
import { HeroThreeD } from '../components/HeroThreeD';
import { portfolioData } from '../data/portfolioData';

const TypingText: React.FC<{ texts: string[] }> = ({ texts }) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  // Blinking cursor effect
  useEffect(() => {
    const blinkTimeout = setTimeout(() => {
      setBlink((prev) => !prev);
    }, 500);
    return () => clearTimeout(blinkTimeout);
  }, [blink]);

  // Typing logic
  useEffect(() => {
    if (subIndex === texts[index].length + 1 && !reverse) {
      const reverseTimeout = setTimeout(() => setReverse(true), 2000);
      return () => clearTimeout(reverseTimeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % texts.length);
      return;
    }

    const typeTimeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 45 : 95);

    return () => clearTimeout(typeTimeout);
  }, [subIndex, index, reverse, texts]);

  return (
    <span className="text-highlight font-semibold">
      {texts[index].substring(0, subIndex)}
      <span className={blink ? 'opacity-100' : 'opacity-0'}>|</span>
    </span>
  );
};

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="min-h-screen w-full flex items-center justify-center pt-24 md:pt-28 pb-12 overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full relative z-10">
        
        {/* Left copy text info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col justify-center space-y-6 md:space-y-8"
        >
          <div className="space-y-2">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="text-primary-accent font-medium text-sm md:text-base tracking-wider uppercase"
            >
              Hello, I'm
            </motion.p>
            
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-text-primary tracking-tight font-display leading-[1.05]"
            >
              {portfolioData.name}
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-xl sm:text-2xl md:text-3xl text-text-secondary font-display font-medium mt-2 flex flex-col sm:flex-row sm:items-center gap-1.5 h-16 sm:h-auto"
            >
              <span>Aspiring</span>
              <TypingText texts={portfolioData.rolesList} />
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-sm md:text-base text-text-secondary max-w-xl leading-relaxed font-sans"
          >
            {portfolioData.bio.hero}
          </motion.p>

          {/* Social Icons links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="flex items-center gap-4"
          >
            <a
              href="https://linkedin.com/in/gajendran-k"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-white/10 hover:border-primary-accent/40 bg-white/2 hover:bg-primary-accent/15 text-text-secondary hover:text-text-primary transition-all cursor-pointer"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://github.com/GajendranK"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-white/10 hover:border-primary-accent/40 bg-white/2 hover:bg-primary-accent/15 text-text-secondary hover:text-text-primary transition-all cursor-pointer"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="mailto:gajendran.k.aiml@gmail.com"
              className="p-3 rounded-full border border-white/10 hover:border-primary-accent/40 bg-white/2 hover:bg-primary-accent/15 text-text-secondary hover:text-text-primary transition-all cursor-pointer"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </motion.div>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-wrap gap-4 items-center"
          >
            <a
              href="/resume.pdf"
              download
              className="glow-btn-primary flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary-accent to-secondary-accent text-white font-semibold shadow-lg hover:opacity-95 hover:shadow-primary-accent/10 transition-all cursor-pointer text-sm"
            >
              <Download size={16} /> Download Resume
            </a>
            <a
              href="#projects"
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 hover:border-primary-accent/40 bg-white/3 dark:bg-white/1 hover:bg-primary-accent/10 text-text-primary font-semibold hover:-translate-y-0.5 transition-all cursor-pointer text-sm"
            >
              View Projects <ArrowRight size={16} className="text-highlight" />
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 hover:border-highlight/40 bg-white/3 dark:bg-white/1 hover:bg-highlight/10 text-text-primary font-semibold hover:-translate-y-0.5 transition-all cursor-pointer text-sm"
            >
              Contact Me <Send size={16} className="text-secondary-accent" />
            </a>
          </motion.div>
        </motion.div>

        {/* Right 3D Scene */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8, type: 'spring', damping: 20 }}
          className="lg:col-span-5 flex justify-center w-full mt-6 lg:mt-0"
        >
          <HeroThreeD />
        </motion.div>
      </div>
    </section>
  );
};
export default Hero;

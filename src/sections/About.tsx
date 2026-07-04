import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { Cpu, Award, Code, Database, Compass } from 'lucide-react';

const AnimatedCounter: React.FC<{ value: number; duration?: number }> = ({ value, duration = 1500 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated) {
          setAnimated(true);
          let startTimestamp: number | null = null;
          const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            setCount(Math.floor(progress * value));
            if (progress < 1) {
              window.requestAnimationFrame(step);
            } else {
              setCount(value);
            }
          };
          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [value, duration, animated]);

  return <span ref={ref}>{count}</span>;
};

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 w-full relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="mb-12 md:mb-16">
          <p className="text-primary-accent font-medium text-xs md:text-sm tracking-widest uppercase">
            Get To Know Me
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight font-display mt-1">
            About Me
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-accent to-highlight mt-3 rounded-full" />
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Bio text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-text-primary font-display">
              Building the Future with Intelligent Architectures
            </h3>
            <p className="text-text-secondary leading-relaxed whitespace-pre-line text-sm md:text-base">
              {portfolioData.bio.about}
            </p>
          </motion.div>

          {/* Right Profile Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex justify-center relative"
          >
            <div className="relative w-72 h-72 md:w-80 md:h-80 flex items-center justify-center">
              {/* Outer rotating neon glow ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-primary-accent via-highlight to-secondary-accent opacity-20 blur-xl animate-[pulse_4s_infinite]" />
              <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-primary-accent via-highlight to-secondary-accent opacity-35 animate-[spin_10s_linear_infinite]" />
              
              {/* Inner container */}
              <div className="relative w-full h-full bg-secondary-bg/90 border border-white/10 rounded-3xl backdrop-blur-md overflow-hidden flex flex-col items-center justify-center p-6 text-center shadow-2xl">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-accent/20 to-highlight/20 border border-highlight/40 flex items-center justify-center mb-4 relative">
                  <Cpu className="text-highlight w-10 h-10 animate-pulse" />
                  <div className="absolute bottom-0 right-0 w-4 h-4 bg-success border-2 border-secondary-bg rounded-full" />
                </div>
                
                <h4 className="text-lg font-bold text-text-primary font-display">GAJENDRAN K</h4>
                <p className="text-xs text-primary-accent font-medium mt-1 uppercase tracking-wider font-display">AI / ML Specialist</p>
                
                {/* SVG Neural Node graphic simulation */}
                <svg className="w-full h-24 mt-4 opacity-40" viewBox="0 0 200 80">
                  <path d="M20,40 L60,20 L100,60 L140,20 L180,40" stroke="var(--primary-accent)" strokeWidth="1.5" fill="none" />
                  <path d="M20,40 L100,60 L180,40" stroke="var(--highlight)" strokeWidth="1" fill="none" />
                  <circle cx="20" cy="40" r="4" fill="var(--highlight)" />
                  <circle cx="60" cy="20" r="4" fill="var(--primary-accent)" />
                  <circle cx="100" cy="60" r="4" fill="var(--secondary-accent)" />
                  <circle cx="140" cy="20" r="4" fill="var(--primary-accent)" />
                  <circle cx="180" cy="40" r="4" fill="var(--highlight)" />
                </svg>

                <span className="mt-4 px-3 py-1 rounded-full border border-white/5 bg-white/2 text-[10px] text-text-secondary uppercase tracking-widest font-mono">
                  Location: Tamil Nadu, India
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Grid Counters */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-16 md:mt-24">
          {portfolioData.stats.map((stat, i) => {
            let IconComponent = Code;
            if (i === 1) IconComponent = Award;
            if (i === 2) IconComponent = Database;
            if (i === 3) IconComponent = Compass;
            if (i === 4) IconComponent = Cpu;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glassmorphism p-5 rounded-2xl flex flex-col items-center justify-center text-center interactive-card gradient-border-hover"
              >
                <div className="p-2.5 rounded-xl bg-primary-accent/10 border border-primary-accent/20 mb-3 text-primary-accent">
                  <IconComponent size={20} />
                </div>
                <h3 className="text-2xl md:text-3xl font-extrabold text-text-primary font-display flex items-center justify-center">
                  <AnimatedCounter value={stat.value} />
                  <span>{stat.suffix}</span>
                </h3>
                <p className="text-xs text-text-secondary mt-1 uppercase font-mono tracking-wider">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
export default About;

import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 w-full relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="mb-12 md:mb-16">
          <p className="text-primary-accent font-medium text-xs md:text-sm tracking-widest uppercase">
            Professional Vouching
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight font-display mt-1">
            Testimonials
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-accent to-highlight mt-3 rounded-full" />
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {portfolioData.testimonials.map((test, idx) => (
            <motion.div
              key={test.name + idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="glassmorphism p-6 md:p-8 rounded-2xl border border-white/5 hover:border-primary-accent/25 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between relative group interactive-card"
            >
              {/* Quote Icon mark */}
              <div className="absolute top-6 right-6 text-primary-accent/15 group-hover:text-primary-accent/30 transition-colors">
                <Quote size={40} />
              </div>

              <div>
                <p className="text-xs md:text-sm text-text-secondary leading-relaxed italic pr-8">
                  "{test.text}"
                </p>
              </div>

              {/* Author info */}
              <div className="flex items-center gap-3.5 mt-8 pt-6 border-t border-white/5">
                <img
                  src={test.avatar}
                  alt={test.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-primary-accent/35"
                />
                <div>
                  <h4 className="text-sm font-bold text-text-primary font-display">
                    {test.name}
                  </h4>
                  <p className="text-[10px] text-text-secondary font-mono mt-0.5 uppercase tracking-wide">
                    {test.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Testimonials;

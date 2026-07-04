import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 w-full relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="mb-12 md:mb-16">
          <p className="text-primary-accent font-medium text-xs md:text-sm tracking-widest uppercase">
            Professional Path
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight font-display mt-1">
            Work Experience
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-accent to-highlight mt-3 rounded-full" />
        </div>

        {/* Timeline representation */}
        <div className="relative max-w-3xl mx-auto pl-6 md:pl-10 border-l-2 border-primary-accent/25 py-2">
          {portfolioData.experiences.map((exp, idx) => (
            <div key={exp.role + idx} className="relative mb-12 last:mb-0">
              
              {/* Timeline bubble/node */}
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', delay: 0.1 }}
                className="absolute -left-[35px] md:-left-[51px] top-1 w-6 h-6 md:w-8 md:h-8 rounded-full bg-gradient-to-r from-primary-accent to-secondary-accent text-white flex items-center justify-center shadow-lg border-4 border-background"
              >
                <Briefcase size={12} className="md:w-3.5 md:h-3.5" />
              </motion.div>

              {/* Experience Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="glassmorphism p-6 md:p-8 rounded-2xl border border-white/5 hover:border-primary-accent/20 transition-all duration-300 shadow-xl relative overflow-hidden group"
              >
                {/* Background soft glow gradient card */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-accent/5 rounded-full blur-3xl pointer-events-none group-hover:bg-primary-accent/10 transition-colors" />

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-text-primary font-display flex items-center gap-2">
                      {exp.role}
                    </h3>
                    <h4 className="text-sm font-semibold text-primary-accent mt-0.5 font-display">
                      {exp.company}
                    </h4>
                  </div>
                  
                  {/* Calendar Duration */}
                  <div className="flex items-center gap-1.5 text-xs text-text-secondary font-mono border border-white/5 px-2.5 py-1 rounded-full bg-white/2">
                    <Calendar size={12} className="text-highlight" />
                    {exp.duration}
                  </div>
                </div>

                {/* Job Bullets responsibilities */}
                <ul className="space-y-3.5 mt-6">
                  {exp.bullets.map((bullet, bIdx) => (
                    <motion.li
                      key={bIdx}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: bIdx * 0.05, duration: 0.4 }}
                      className="flex items-start gap-3 text-sm text-text-secondary leading-relaxed hover:text-text-primary transition-colors"
                    >
                      <CheckCircle2 size={15} className="text-success shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </motion.li>
                  ))}
                </ul>

              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Experience;

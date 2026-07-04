import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 w-full relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="mb-12 md:mb-16">
          <p className="text-primary-accent font-medium text-xs md:text-sm tracking-widest uppercase">
            Academic Foundation
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight font-display mt-1">
            Education
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-accent to-highlight mt-3 rounded-full" />
        </div>

        {/* Education Card container */}
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glassmorphism p-6 md:p-8 rounded-2xl border border-white/5 hover:border-highlight/20 transition-all duration-300 shadow-xl relative overflow-hidden group"
          >
            {/* Ambient background blob */}
            <div className="absolute -top-12 -left-12 w-40 h-40 bg-highlight/5 rounded-full blur-3xl pointer-events-none group-hover:bg-highlight/10 transition-colors" />

            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="p-3.5 rounded-xl bg-gradient-to-tr from-primary-accent to-secondary-accent text-white shrink-0 shadow-lg">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-text-primary font-display">
                    {portfolioData.education.degree}
                  </h3>
                  <h4 className="text-base font-semibold text-highlight mt-1 font-display">
                    {portfolioData.education.major}
                  </h4>
                  <p className="text-sm text-text-secondary mt-1 font-display flex items-center gap-1">
                    {portfolioData.education.institution}
                  </p>
                </div>
              </div>

              {/* Date badge */}
              <div className="flex items-center gap-1.5 text-xs text-text-secondary font-mono border border-white/5 px-2.5 py-1 rounded-full bg-white/2 self-start md:self-auto">
                <Calendar size={12} className="text-primary-accent" />
                {portfolioData.education.duration}
              </div>
            </div>

            {/* Extra details about B.E. AI & ML program */}
            <div className="mt-8 pt-6 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <h5 className="text-xs font-semibold text-text-secondary uppercase tracking-widest font-mono">
                  Core Subjects Covered
                </h5>
                <div className="flex flex-wrap gap-1.5">
                  {["Data Structures", "Design & Analysis of Algorithms", "Deep Learning", "Natural Language Processing", "Computer Vision", "Object Oriented Programming"].map((sub) => (
                    <span key={sub} className="px-2 py-0.5 rounded-md bg-white/2 border border-white/5 text-[10px] text-text-secondary">
                      {sub}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="space-y-3 flex flex-col justify-between">
                <div>
                  <h5 className="text-xs font-semibold text-text-secondary uppercase tracking-widest font-mono">
                    Milestone
                  </h5>
                  <p className="text-xs text-text-primary mt-1 font-sans font-medium flex items-center gap-1">
                    <Award size={13} className="text-success" />
                    {portfolioData.education.graduation}
                  </p>
                </div>
                <div className="text-[10px] text-text-secondary flex items-center gap-1 font-mono uppercase">
                  <MapPin size={10} className="text-primary-accent" /> Tamil Nadu, India
                </div>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};
export default Education;

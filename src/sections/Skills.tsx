import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { Code2, Cpu, Library, Wrench } from 'lucide-react';

export const Skills: React.FC = () => {
  const categories = [
    {
      title: 'Programming',
      icon: Code2,
      skills: portfolioData.skills.programming,
      colorClass: 'text-secondary-accent',
      bgGlow: 'hover:border-secondary-accent/40 hover:shadow-secondary-accent/5',
      accentColor: '#3B82F6'
    },
    {
      title: 'AI & ML',
      icon: Cpu,
      skills: portfolioData.skills.aiml,
      colorClass: 'text-primary-accent',
      bgGlow: 'hover:border-primary-accent/40 hover:shadow-primary-accent/5',
      accentColor: '#7C3AED'
    },
    {
      title: 'Frameworks',
      icon: Library,
      skills: portfolioData.skills.frameworks,
      colorClass: 'text-highlight',
      bgGlow: 'hover:border-highlight/40 hover:shadow-highlight/5',
      accentColor: '#22D3EE'
    },
    {
      title: 'Tools',
      icon: Wrench,
      skills: portfolioData.skills.tools,
      colorClass: 'text-success',
      bgGlow: 'hover:border-success/40 hover:shadow-success/5',
      accentColor: '#10B981'
    },
  ];

  return (
    <section id="skills" className="py-20 w-full relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="mb-12 md:mb-16">
          <p className="text-primary-accent font-medium text-xs md:text-sm tracking-widest uppercase">
            Technical Arsenal
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight font-display mt-1">
            Skills & Abilities
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-accent to-highlight mt-3 rounded-full" />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className={`glassmorphism p-6 md:p-8 rounded-2xl border border-white/5 transition-all duration-300 ${category.bgGlow} hover:shadow-2xl flex flex-col group`}
              >
                {/* Header info */}
                <div className="flex items-center gap-3.5 mb-6">
                  <div className={`p-3 rounded-xl bg-white/3 group-hover:scale-110 transition-transform ${category.colorClass}`}>
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-text-primary font-display">
                    {category.title}
                  </h3>
                </div>

                {/* Badges list */}
                <div className="flex flex-wrap gap-2.5 flex-1 content-start">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill}
                      whileHover={{ scale: 1.05 }}
                      className="px-3.5 py-2 rounded-xl bg-secondary-bg/85 border border-white/5 hover:border-transparent text-xs text-text-secondary hover:text-text-primary transition-all duration-200 cursor-default select-none"
                      style={{
                        '--hover-border-color': category.accentColor,
                      } as React.CSSProperties}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = category.accentColor;
                        e.currentTarget.style.boxShadow = `0 0 12px ${category.accentColor}33`;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
export default Skills;

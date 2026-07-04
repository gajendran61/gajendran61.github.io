import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { Award, ExternalLink } from 'lucide-react';

export const Certifications: React.FC = () => {
  return (
    <section id="certificates" className="py-20 w-full relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="mb-12 md:mb-16">
          <p className="text-primary-accent font-medium text-xs md:text-sm tracking-widest uppercase">
            Credential Verifications
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight font-display mt-1">
            Certifications
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-accent to-highlight mt-3 rounded-full" />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {portfolioData.certificates.map((cert, idx) => (
            <motion.div
              key={cert.title + idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.5 }}
              className="glassmorphism p-5 rounded-2xl border border-white/5 hover:border-primary-accent/30 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group interactive-card"
            >
              <div>
                {/* Cert Icon */}
                <div className="p-2.5 rounded-xl bg-primary-accent/10 border border-primary-accent/20 mb-4 text-primary-accent w-fit group-hover:scale-110 transition-transform">
                  <Award size={18} />
                </div>
                <h3 className="text-sm font-bold text-text-primary font-display group-hover:text-highlight transition-colors line-clamp-2 leading-snug">
                  {cert.title}
                </h3>
                <p className="text-[11px] text-text-secondary mt-1.5 font-display font-medium uppercase tracking-wider">
                  {cert.issuer}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] text-text-secondary font-mono">
                  Issued: {cert.date}
                </span>
                
                {/* View link CTA */}
                <a
                  href={cert.credentialUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-[10px] text-highlight hover:text-text-primary font-mono uppercase tracking-wider transition-colors"
                >
                  Verify <ExternalLink size={10} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Certifications;

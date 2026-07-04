import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Trophy, Hourglass, FolderGit2, BookOpen, GraduationCap } from 'lucide-react';

const AnimatedCounter: React.FC<{ value: number; duration?: number }> = ({ value, duration = 1200 }) => {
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

export const Achievements: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fired, setFired] = useState(false);

  // Trigger global confetti blast when scrolling into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !fired) {
          setFired(true);
          triggerConfettiBlast();
        }
      },
      { threshold: 0.25 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [fired]);

  const triggerConfettiBlast = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.8 },
      colors: ['#7C3AED', '#3B82F6', '#22D3EE'],
    });
  };

  const handleCardHover = () => {
    // Subtle mini confetti spray on hover
    confetti({
      particleCount: 15,
      spread: 45,
      origin: { y: 0.85 },
      colors: ['#22D3EE', '#10B981'],
    });
  };

  const achievements = [
    {
      label: 'AI Projects',
      value: 12,
      suffix: '+',
      icon: FolderGit2,
      color: 'text-primary-accent',
      desc: 'Constructed custom models & RAG pipelines.'
    },
    {
      label: 'Certifications',
      value: 9,
      suffix: '',
      icon: Trophy,
      color: 'text-highlight',
      desc: 'Credentials from IBM, AWS & DeepLearning.AI.'
    },
    {
      label: 'Internship Experience',
      value: 1,
      suffix: '',
      icon: GraduationCap,
      color: 'text-success',
      desc: 'Collaborated on production agent workflows.'
    },
    {
      label: 'Hackathons',
      value: 4,
      suffix: '',
      icon: Sparkles,
      color: 'text-secondary-accent',
      desc: 'Competed & developed solutions under timelines.'
    },
    {
      label: 'Coding Hours',
      value: 800,
      suffix: '+',
      icon: Hourglass,
      color: 'text-primary-accent',
      desc: 'Active log time in VS Code & Jupyter notebooks.'
    },
    {
      label: 'Research Interests',
      value: 3,
      suffix: '',
      icon: BookOpen,
      color: 'text-highlight',
      desc: 'Generative AI, Multimodal Agents & RAG.'
    }
  ];

  return (
    <section id="achievements" ref={containerRef} className="py-20 w-full relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="mb-12 md:mb-16 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-primary-accent font-medium text-xs md:text-sm tracking-widest uppercase">
              Milestone Accomplishments
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight font-display mt-1">
              Achievements
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-primary-accent to-highlight mt-3 rounded-full" />
          </div>
          
          <button
            onClick={triggerConfettiBlast}
            className="px-4 py-2 rounded-xl border border-highlight/20 hover:border-highlight/50 bg-highlight/5 text-highlight text-xs font-semibold cursor-pointer transition-colors w-fit flex items-center gap-1.5"
          >
            <Sparkles size={12} className="animate-spin" /> Celebrate!
          </button>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((ach, idx) => {
            const Icon = ach.icon;
            return (
              <motion.div
                key={ach.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05, duration: 0.5 }}
                onMouseEnter={handleCardHover}
                className="glassmorphism p-6 rounded-2xl border border-white/5 hover:border-highlight/25 hover:shadow-xl transition-all duration-300 flex items-start gap-4 cursor-default select-none group"
              >
                {/* Icon wrapper */}
                <div className={`p-3 rounded-xl bg-white/3 shrink-0 ${ach.color} group-hover:scale-110 transition-transform`}>
                  <Icon size={22} />
                </div>
                
                <div>
                  <h3 className="text-2xl font-extrabold text-text-primary font-display flex items-center">
                    <AnimatedCounter value={ach.value} />
                    <span>{ach.suffix}</span>
                  </h3>
                  <h4 className="text-sm font-bold text-text-primary mt-1 font-display">
                    {ach.label}
                  </h4>
                  <p className="text-xs text-text-secondary mt-1.5 leading-relaxed">
                    {ach.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
export default Achievements;

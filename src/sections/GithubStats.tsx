import React from 'react';
import { motion } from 'framer-motion';
import { GitBranch, Star, GitPullRequest, GitMerge, Sparkles } from 'lucide-react';

export const GithubStats: React.FC = () => {
  // Mock contribution grid cells (53 weeks * 7 days)
  // Fill it with varying activity levels (0: none, 1: low, 2: medium, 3: high)
  const generateContributionData = () => {
    const data: number[] = [];
    for (let i = 0; i < 53 * 7; i++) {
      // Create organic looking waves/clusters of activity
      const base = Math.sin(i / 10) * Math.cos(i / 4);
      const rand = Math.random();
      if (base > 0.4) {
        data.push(rand > 0.4 ? 3 : 2);
      } else if (base > 0) {
        data.push(rand > 0.5 ? 2 : 1);
      } else {
        data.push(rand > 0.85 ? 1 : 0);
      }
    }
    return data;
  };

  const contributionCells = generateContributionData();

  // Helper to map activity levels to Tailwind/CSS colors
  const getColorClass = (level: number) => {
    switch (level) {
      case 3: return 'bg-highlight shadow-[0_0_8px_rgba(34,211,238,0.4)]'; // High (cyan)
      case 2: return 'bg-primary-accent/80'; // Medium (violet)
      case 1: return 'bg-primary-accent/30'; // Low (faded violet)
      case 0:
      default:
        return 'bg-white/5'; // None
    }
  };

  const stats = [
    { label: 'Total Commits', value: '1,424', icon: GitMerge, color: 'text-primary-accent' },
    { label: 'Stars Earned', value: '48', icon: Star, color: 'text-highlight' },
    { label: 'Repositories', value: '18', icon: GitBranch, color: 'text-success' },
    { label: 'Open PRs', value: '32', icon: GitPullRequest, color: 'text-secondary-accent' }
  ];

  return (
    <section id="github" className="py-20 w-full relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="mb-12 md:mb-16">
          <p className="text-primary-accent font-medium text-xs md:text-sm tracking-widest uppercase">
            Open Source Track
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight font-display mt-1">
            GitHub Contributions
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-accent to-highlight mt-3 rounded-full" />
        </div>

        {/* GitHub Stats Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
          
          {/* Contribution Graph (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-8 glassmorphism p-6 rounded-2xl border border-white/5 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-base font-bold text-text-primary font-display flex items-center gap-1.5">
                Activity Calendar <Sparkles size={14} className="text-highlight animate-pulse" />
              </h3>
              <p className="text-xs text-text-secondary mt-1">
                Visualizing code pushes, repository creations, and pull requests over the last 12 months.
              </p>
            </div>

            {/* Grid Container */}
            <div className="overflow-x-auto mt-6 pb-2">
              <div className="flex gap-[3px] min-w-[620px] h-[90px] select-none">
                {/* 53 Columns */}
                {Array.from({ length: 53 }).map((_, weekIdx) => (
                  <div key={weekIdx} className="flex flex-col gap-[3px]">
                    {Array.from({ length: 7 }).map((_, dayIdx) => {
                      const idx = weekIdx * 7 + dayIdx;
                      const level = contributionCells[idx] || 0;
                      return (
                        <div
                          key={dayIdx}
                          className={`w-[9px] h-[9px] rounded-xs transition-colors duration-300 ${getColorClass(level)}`}
                          title={`Activity level: ${level}`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            {/* Legend */}
            <div className="flex items-center justify-between text-[10px] text-text-secondary mt-4 pt-4 border-t border-white/5">
              <span>Learn more at github.com/GajendranK</span>
              <div className="flex items-center gap-1.5 font-mono">
                <span>Less</span>
                <div className="w-[9px] h-[9px] rounded-xs bg-white/5" />
                <div className="w-[9px] h-[9px] rounded-xs bg-primary-accent/30" />
                <div className="w-[9px] h-[9px] rounded-xs bg-primary-accent/80" />
                <div className="w-[9px] h-[9px] rounded-xs bg-highlight" />
                <span>More</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Metrics (4 cols) */}
          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-4 w-full">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05, duration: 0.5 }}
                  className="glassmorphism p-4 rounded-xl border border-white/5 flex items-center gap-3.5 group hover:border-highlight/15"
                >
                  <div className={`p-2.5 rounded-lg bg-white/3 shrink-0 ${stat.color} group-hover:scale-105 transition-transform`}>
                    <Icon size={16} />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-text-primary font-display leading-none">
                      {stat.value}
                    </h4>
                    <p className="text-[10px] text-text-secondary mt-1 uppercase font-mono tracking-wider">
                      {stat.label}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
export default GithubStats;

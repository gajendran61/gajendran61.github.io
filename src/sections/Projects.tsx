import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData, type Project } from '../data/portfolioData';
import { Github, ExternalLink, Search, X, Sparkles } from 'lucide-react';

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Filter projects by category and query search
  const filteredProjects = portfolioData.projects.filter((p) => {
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.tech.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="py-20 w-full relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title & Stats */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-primary-accent font-medium text-xs md:text-sm tracking-widest uppercase">
              Proven Prototypes
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight font-display mt-1">
              Featured Projects
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-primary-accent to-highlight mt-3 rounded-full" />
          </div>

          {/* Search bar input details */}
          <div className="relative w-full md:w-80">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-text-secondary">
              <Search size={16} />
            </span>
            <input
              type="text"
              placeholder="Search by project or tech..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-white/10 bg-white/2 placeholder:text-text-secondary text-text-primary text-xs focus:outline-none focus:border-primary-accent focus:ring-1 focus:ring-primary-accent transition-all"
            />
          </div>
        </div>

        {/* Category selection Tabs */}
        <div className="flex flex-wrap items-center gap-2.5 mb-10">
          {[
            { id: 'all', label: 'All Projects' },
            { id: 'genai', label: 'Generative AI' },
            { id: 'ml', label: 'Machine Learning' },
            { id: 'strategy', label: 'Transformation Strategy' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all duration-350 border ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-primary-accent to-secondary-accent text-white border-transparent'
                  : 'bg-white/3 border-white/5 text-text-secondary hover:text-text-primary hover:border-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((p) => (
              <ProjectCard key={p.id} project={p} onClick={() => setSelectedProject(p)} />
            ))}
          </AnimatePresence>
        </div>

        {/* Empty state if nothing matches */}
        {filteredProjects.length === 0 && (
          <div className="w-full text-center py-12 glassmorphism rounded-2xl border border-white/5">
            <p className="text-text-secondary text-sm">No projects found matching the criteria.</p>
          </div>
        )}

      </div>

      {/* Project details overlay modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
};

// --- Project Card Component with 3D Tilt Effect ---
const ProjectCard: React.FC<{ project: Project; onClick: () => void }> = ({ project, onClick }) => {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    const rX = (mouseY / (height / 2)) * -6; // tilt limit 6 deg
    const rY = (mouseX / (width / 2)) * 6;  // tilt limit 6 deg
    setRotate({ x: rX, y: rY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glassmorphism rounded-2xl border border-white/5 overflow-hidden group cursor-pointer hover:border-primary-accent/40 shadow-xl transition-all select-none h-full flex flex-col"
      style={{
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        transition: rotate.x === 0 ? 'transform 0.5s ease' : 'none',
      }}
    >
      {/* Project Thumbnail Image */}
      <div className="relative h-44 overflow-hidden shrink-0">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Glow tint top banner */}
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60" />
        <span className="absolute top-3 right-3 px-2 py-0.5 rounded-md border border-white/10 bg-background/80 text-[9px] uppercase tracking-wider text-highlight font-mono">
          {project.category}
        </span>
      </div>

      {/* Card Metadata Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold text-text-primary font-display group-hover:text-primary-accent transition-colors flex items-center justify-between">
            {project.title}
          </h3>
          <p className="text-xs text-text-secondary leading-relaxed mt-2.5 line-clamp-3">
            {project.description}
          </p>
        </div>

        <div className="mt-5">
          {/* Badges limit */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tech.slice(0, 3).map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 rounded-md border border-white/5 bg-white/2 text-[9px] text-text-secondary font-mono"
              >
                {t}
              </span>
            ))}
            {project.tech.length > 3 && (
              <span className="px-2 py-0.5 rounded-md border border-white/5 bg-white/2 text-[9px] text-text-secondary font-mono">
                +{project.tech.length - 3} more
              </span>
            )}
          </div>

          {/* Action CTAs */}
          <div className="flex items-center justify-between pt-3.5 border-t border-white/5 text-[10px] text-text-secondary">
            <span className="group-hover:text-highlight transition-colors flex items-center gap-1 font-mono uppercase tracking-wider">
              Explore Details <Sparkles size={10} className="text-highlight animate-pulse" />
            </span>
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg border border-white/5 bg-white/2 text-text-secondary hover:text-text-primary">
                <Github size={12} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// --- Project Detail Modal Popup ---
const ProjectModal: React.FC<{ project: Project; onClose: () => void }> = ({ project, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark overlay backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-background/80 backdrop-blur-md"
      />

      {/* Modal Card Frame */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 30 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="relative w-full max-w-2xl bg-secondary-bg/95 border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col"
      >
        {/* Banner image wrapper */}
        <div className="relative h-56 md:h-72 w-full shrink-0">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-secondary-bg via-secondary-bg/30 to-transparent" />
          
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-xl bg-background/60 hover:bg-background/80 border border-white/10 text-text-primary cursor-pointer transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Modal content body */}
        <div className="p-6 md:p-8 flex-1 overflow-y-auto max-h-[50vh]">
          <span className="px-2.5 py-0.5 rounded-full border border-primary-accent/40 bg-primary-accent/10 text-[9px] uppercase tracking-wider text-primary-accent font-mono">
            {project.category}
          </span>
          <h3 className="text-2xl font-bold text-text-primary mt-2 font-display">
            {project.title}
          </h3>

          <h4 className="text-xs font-semibold text-text-secondary uppercase tracking-widest font-mono mt-6">
            Project Overview
          </h4>
          <p className="text-xs md:text-sm text-text-secondary leading-relaxed mt-2 whitespace-pre-line">
            {project.details}
          </p>

          <h4 className="text-xs font-semibold text-text-secondary uppercase tracking-widest font-mono mt-6">
            Technology Stack
          </h4>
          <div className="flex flex-wrap gap-2 mt-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-xl border border-white/5 bg-white/2 text-[10px] text-highlight font-mono"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Modal bottom foot drawer CTA */}
        <div className="p-5 border-t border-white/5 bg-white/1 flex items-center justify-between gap-4">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 rounded-xl border border-white/10 hover:border-primary-accent/40 bg-white/3 text-center flex items-center justify-center gap-2 text-xs text-text-primary font-semibold transition-colors cursor-pointer"
          >
            <Github size={14} /> Repository
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-primary-accent to-secondary-accent text-center flex items-center justify-center gap-2 text-xs text-white font-semibold shadow-lg hover:opacity-95 transition-opacity cursor-pointer"
            >
              <ExternalLink size={14} /> Live Demo
            </a>
          )}
        </div>
      </motion.div>
    </div>
  );
};
export default Projects;

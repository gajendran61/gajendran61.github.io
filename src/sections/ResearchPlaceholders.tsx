import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Newspaper, Award, Microscope, ArrowUpRight } from 'lucide-react';

interface Entry {
  title: string;
  source: string;
  date: string;
  desc: string;
  tag: string;
  link?: string;
}

const PUBLICATIONS: Entry[] = [
  {
    title: 'Optimizing RAG Indexes for Multi-Vector Retrieval in Domain-Specific Knowledge Bases',
    source: 'ArXiv Pre-print',
    date: 'July 2025',
    desc: 'Investigated chunk indexing configurations on vectorized medical slides to maximize retrieval recall and minimize token consumption in small local LLMs.',
    tag: 'Pre-print'
  },
  {
    title: 'Agentic AI Orchestrations: Comparative Review of LangGraph and Autogen Frameworks',
    source: 'CSI Academic Journal',
    date: 'February 2025',
    desc: 'Authored a benchmarking paper comparing state-machine graphs against conversational agent clusters for autonomous software testing cycles.',
    tag: 'Published'
  }
];

const RESEARCH: Entry[] = [
  {
    title: 'Multimodal PowerPoint Understanding via Vision-Language Fine-Tuning',
    source: 'Independent Research',
    date: 'Ongoing',
    desc: 'Training custom adapters on LLaVA to accurately identify layout outlines, charts, and diagrams on presentation templates for voice narration.',
    tag: 'Active'
  },
  {
    title: 'Speech Emotion Synthesizers for Voice Assistants',
    source: 'Department AI Project',
    date: 'Winter 2024',
    desc: 'Synthesizing voice inflections using generative models to match speech explaining speed to student engagement markers.',
    tag: 'Completed'
  }
];

const BLOG: Entry[] = [
  {
    title: 'How to Run 8B Parameter Models locally on Consumer GPU cards',
    source: 'GK Dev Blog',
    date: 'June 2025',
    desc: 'A complete step-by-step walkthrough on quantizing HuggingFace weights using GGUF and running local instances with Ollama.',
    tag: 'Technical'
  },
  {
    title: 'Introduction to Agentic Workflows: Moving beyond Simple Prompts',
    source: 'GK Dev Blog',
    date: 'April 2025',
    desc: 'Why stateful routing and cycles inside LangGraph create resilient applications compared to standard linear prompt sequences.',
    tag: 'Tutorial'
  }
];

const AWARDS: Entry[] = [
  {
    title: 'Smart India Hackathon Finalist',
    source: 'Ministry of Education, India',
    date: '2024',
    desc: 'Shortlisted among top teams nationwide for designing an AI classification model to detect crop diseases from aerial drone photography.',
    tag: 'National'
  },
  {
    title: 'CSI Merit Scholar Award',
    source: 'CSI College of Engineering',
    date: '2023 - 2024',
    desc: 'Awarded academic scholarship for maintaining top tier rankings in academic semesters in AI & Machine Learning coursework.',
    tag: 'Academic'
  }
];

export const ResearchPlaceholders: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'pubs' | 'research' | 'blog' | 'awards'>('pubs');

  const tabs = [
    { id: 'pubs', label: 'Publications', icon: BookOpen, data: PUBLICATIONS },
    { id: 'research', label: 'Research', icon: Microscope, data: RESEARCH },
    { id: 'blog', label: 'Blog', icon: Newspaper, data: BLOG },
    { id: 'awards', label: 'Awards', icon: Award, data: AWARDS }
  ];

  const currentTab = tabs.find((t) => t.id === activeTab)!;

  return (
    <section id="research-hub" className="py-20 w-full relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="mb-12 md:mb-16">
          <p className="text-primary-accent font-medium text-xs md:text-sm tracking-widest uppercase">
            Knowledge Outputs
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight font-display mt-1">
            Research & Publications
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-accent to-highlight mt-3 rounded-full" />
        </div>

        {/* Tabbed interface layout */}
        <div className="max-w-4xl mx-auto flex flex-col gap-8">
          {/* Tab selectors */}
          <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl bg-white/2 border border-white/5 w-fit mx-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer transition-all duration-350 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-primary-accent to-secondary-accent text-white shadow-md'
                      : 'text-text-secondary hover:text-text-primary hover:bg-white/3'
                  }`}
                >
                  <Icon size={14} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab pane content container */}
          <div className="min-h-[250px] relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {currentTab.data.map((item, idx) => (
                  <div
                    key={item.title + idx}
                    className="glassmorphism p-6 rounded-2xl border border-white/5 flex flex-col justify-between hover:border-primary-accent/20 transition-all duration-300 relative overflow-hidden group interactive-card"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="px-2 py-0.5 rounded-md border border-white/10 bg-white/3 text-[9px] uppercase tracking-wider text-highlight font-mono">
                          {item.tag}
                        </span>
                        <span className="text-[10px] text-text-secondary font-mono">
                          {item.date}
                        </span>
                      </div>
                      
                      <h4 className="text-base font-bold text-text-primary mt-3.5 font-display line-clamp-2 leading-snug group-hover:text-primary-accent transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-xs text-text-secondary mt-2.5 leading-relaxed line-clamp-3">
                        {item.desc}
                      </p>
                    </div>

                    <div className="mt-6 pt-3.5 border-t border-white/5 flex items-center justify-between">
                      <span className="text-[10px] text-text-secondary font-mono">
                        {item.source}
                      </span>
                      
                      <button className="text-[10px] text-highlight hover:text-text-primary flex items-center gap-0.5 font-mono uppercase tracking-wider transition-colors cursor-pointer">
                        Read More <ArrowUpRight size={10} />
                      </button>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
export default ResearchPlaceholders;

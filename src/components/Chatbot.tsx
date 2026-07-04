import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, User, Sparkles } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'bot' | 'user';
  timestamp: Date;
}

const PRESET_QUESTIONS = [
  { text: 'What is your background?', key: 'background' },
  { text: 'Tell me about your projects', key: 'projects' },
  { text: 'What are your skills?', key: 'skills' },
  { text: 'Are you open for internships?', key: 'hire' },
];

const BOT_RESPONSES: Record<string, string> = {
  background: "I am Gajendran K, a B.E. student in Artificial Intelligence and Machine Learning at CSI College of Engineering (graduating 2027). I recently completed an AI Internship where I developed Generative AI solutions, implemented ML models, and constructed LLM/Agentic workflows.",
  projects: "My featured projects include:\n1. **AI Teaching Assistant**: An educational platform using FastAPI and Speech AI to teach students directly from PowerPoints.\n2. **Placement Eligibility Assistant**: An ML system assessing academic and company criteria to predict eligibility.\n3. **AI Transformation Strategy**: Organizational blueprints for AI integration and workflows.",
  skills: "I specialize in:\n• **Languages**: Python, Java, SQL, JavaScript\n• **AI/ML**: Deep Learning, LLMs, Computer Vision, Agentic AI, RAG\n• **Frameworks**: PyTorch, TensorFlow, Scikit-learn, LangChain, LangGraph, OpenCV, React, FastAPI\n• **Tools**: Git, Docker, AWS basics, Google Colab",
  hire: "Yes! I am actively looking for AI/ML Internships and opportunities. You can reach out directly via the Contact form or mail me at gajendran.k.aiml@gmail.com.",
  welcome: "Hello! I am GK's AI assistant. Ask me anything about Gajendran's experience, projects, or skillset!",
  fallback: "I couldn't find a direct answer for that. You can ask about my 'skills', 'projects', 'background', or 'internship'. You can also leave a message in the Contact section below!"
};

export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      text: BOT_RESPONSES.welcome,
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg: Message = {
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Process reply
    setTimeout(() => {
      let botText = '';
      const query = text.toLowerCase();

      if (query.includes('background') || query.includes('who are you') || query.includes('about') || query.includes('education') || query.includes('college')) {
        botText = BOT_RESPONSES.background;
      } else if (query.includes('project') || query.includes('portfolio') || query.includes('teaching assistant') || query.includes('placement')) {
        botText = BOT_RESPONSES.projects;
      } else if (query.includes('skill') || query.includes('tech') || query.includes('python') || query.includes('framework')) {
        botText = BOT_RESPONSES.skills;
      } else if (query.includes('hire') || query.includes('job') || query.includes('intern') || query.includes('opportunity') || query.includes('avail')) {
        botText = BOT_RESPONSES.hire;
      } else {
        botText = BOT_RESPONSES.fallback;
      }

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: botText,
        sender: 'bot',
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1000);
  };

  const handlePresetClick = (key: string, label: string) => {
    const userMsg: Message = {
      id: Date.now().toString(),
      text: label,
      sender: 'user',
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: BOT_RESPONSES[key] || BOT_RESPONSES.fallback,
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 font-sans">
      {/* Floating Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-gradient-to-tr from-primary-accent to-secondary-accent text-white flex items-center justify-center shadow-lg cursor-pointer border border-white/20 select-none neon-glow-primary"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-highlight rounded-full animate-ping" />
        )}
      </motion.button>

      {/* Chat Window Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            className="absolute bottom-16 right-0 w-[90vw] sm:w-[400px] h-[520px] rounded-2xl glassmorphism overflow-hidden flex flex-col shadow-2xl border border-white/10"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-primary-accent/25 to-secondary-accent/25 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary-accent flex items-center justify-center text-white">
                  <Bot size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-text-primary flex items-center gap-1 font-display">
                    GK Assistant <Sparkles size={12} className="text-highlight animate-pulse" />
                  </h3>
                  <p className="text-[10px] text-success flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse inline-block" /> Online
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-text-secondary hover:text-text-primary cursor-pointer transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`flex gap-2 max-w-[80%] ${
                      msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-1 text-[10px] ${
                        msg.sender === 'user'
                          ? 'bg-secondary-accent text-white'
                          : 'bg-primary-accent text-white'
                      }`}
                    >
                      {msg.sender === 'user' ? <User size={12} /> : <Bot size={12} />}
                    </div>
                    <div
                      className={`p-3 rounded-2xl text-xs leading-relaxed whitespace-pre-line border ${
                        msg.sender === 'user'
                          ? 'bg-secondary-accent/15 border-secondary-accent/30 text-text-primary rounded-tr-none'
                          : 'bg-white/3 border-white/5 text-text-primary rounded-tl-none'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex gap-2 max-w-[80%] items-center">
                    <div className="w-6 h-6 rounded-full bg-primary-accent flex items-center justify-center text-white text-[10px]">
                      <Bot size={12} />
                    </div>
                    <div className="p-3 rounded-2xl text-xs bg-white/3 border border-white/5 text-text-secondary rounded-tl-none flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-text-secondary rounded-full animate-bounce [animation-delay:-0.3s]" />
                      <span className="w-1.5 h-1.5 bg-text-secondary rounded-full animate-bounce [animation-delay:-0.15s]" />
                      <span className="w-1.5 h-1.5 bg-text-secondary rounded-full animate-bounce" />
                    </div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Presets Chips */}
            <div className="px-4 py-2 flex flex-wrap gap-1.5 border-t border-white/5 bg-white/1">
              {PRESET_QUESTIONS.map((q) => (
                <button
                  key={q.key}
                  onClick={() => handlePresetClick(q.key, q.text)}
                  className="px-2.5 py-1 rounded-full border border-white/10 hover:border-primary-accent/40 text-[10px] text-text-secondary hover:text-text-primary bg-background/50 hover:bg-primary-accent/10 transition-all cursor-pointer"
                >
                  {q.text}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(inputText);
              }}
              className="p-3 border-t border-white/10 bg-white/1 flex items-center gap-2"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask GK Assistant..."
                className="flex-1 px-3 py-2 text-xs rounded-xl bg-background border border-white/10 text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-primary-accent focus:ring-1 focus:ring-primary-accent"
              />
              <button
                type="submit"
                className="p-2 rounded-xl bg-gradient-to-tr from-primary-accent to-secondary-accent text-white hover:opacity-90 cursor-pointer transition-opacity"
              >
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

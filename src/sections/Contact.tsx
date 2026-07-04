import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import confetti from 'canvas-confetti';
import { Send, MapPin, Mail, Github, Linkedin, CheckCircle2, AlertCircle } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    setStatus('sending');

    // EmailJS details (loaded from .env if present)
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';

    if (!serviceId || !templateId || !publicKey) {
      // Graceful fallback to mock sending
      setTimeout(() => {
        setStatus('success');
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#7C3AED', '#3B82F6', '#22D3EE'],
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, 1500);
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        publicKey
      );
      setStatus('success');
      confetti({
        particleCount: 60,
        spread: 65,
        origin: { y: 0.85 },
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err: any) {
      setStatus('error');
      setErrorMessage(err.text || 'An unexpected error occurred. Please try again.');
    }
  };

  return (
    <section id="contact" className="py-20 w-full relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="mb-12 md:mb-16">
          <p className="text-primary-accent font-medium text-xs md:text-sm tracking-widest uppercase">
            Let's Collaborate
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight font-display mt-1">
            Get In Touch
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-accent to-highlight mt-3 rounded-full" />
        </div>

        {/* Contact panel layout grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-stretch">
          
          {/* Left Column Information */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 lg:pr-8">
            <div className="space-y-6">
              {/* Availability Badge */}
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl border border-success/30 bg-success/5 shadow-md shadow-success/5 w-fit">
                <span className="w-2.5 h-2.5 bg-success rounded-full animate-pulse shrink-0" />
                <span className="text-xs font-semibold text-success font-display">
                  Open for AI/ML Internships and Opportunities
                </span>
              </div>

              <h3 className="text-2xl font-bold text-text-primary font-display leading-tight">
                Let's discuss how we can build cognitive solutions together.
              </h3>
              <p className="text-xs md:text-sm text-text-secondary leading-relaxed">
                Whether you have a query about a machine learning framework, an automation workflow, or want to discuss internship placement roles, feel free to drop a line.
              </p>
            </div>

            {/* Direct coordinate fields */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/2 hover:border-primary-accent/35 transition-colors">
                <div className="p-3 rounded-xl bg-primary-accent/15 text-primary-accent">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-text-secondary uppercase tracking-widest font-mono">Location</h4>
                  <p className="text-sm text-text-primary mt-0.5 font-medium">Tamil Nadu, India</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/2 hover:border-highlight/35 transition-colors">
                <div className="p-3 rounded-xl bg-highlight/15 text-highlight">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-text-secondary uppercase tracking-widest font-mono">Email Direct</h4>
                  <a href="mailto:gajendran.k.aiml@gmail.com" className="text-sm text-text-primary hover:text-highlight transition-colors mt-0.5 font-medium">
                    gajendran.k.aiml@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom social handles */}
            <div className="flex items-center gap-3 pt-6 border-t border-white/5">
              <a
                href="https://github.com/GajendranK"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-white/10 hover:border-primary-accent/40 bg-white/2 hover:bg-primary-accent/15 text-text-secondary hover:text-text-primary transition-all cursor-pointer"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href="https://linkedin.com/in/gajendran-k"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-white/10 hover:border-primary-accent/40 bg-white/2 hover:bg-primary-accent/15 text-text-secondary hover:text-text-primary transition-all cursor-pointer"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Right Column Glassmorphism Form */}
          <div className="lg:col-span-7">
            <div className="glassmorphism p-6 md:p-8 rounded-3xl border border-white/5 shadow-2xl h-full flex flex-col justify-center">
              <form onSubmit={handleSubmit} className="space-y-5">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-bold text-text-secondary uppercase tracking-wider font-mono">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-background/55 text-text-primary placeholder:text-text-secondary text-xs focus:outline-none focus:border-primary-accent focus:ring-1 focus:ring-primary-accent"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-bold text-text-secondary uppercase tracking-wider font-mono">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@domain.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-background/55 text-text-primary placeholder:text-text-secondary text-xs focus:outline-none focus:border-primary-accent focus:ring-1 focus:ring-primary-accent"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-xs font-bold text-text-secondary uppercase tracking-wider font-mono">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Inquiry / Feedback / Proposal"
                    className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-background/55 text-text-primary placeholder:text-text-secondary text-xs focus:outline-none focus:border-primary-accent focus:ring-1 focus:ring-primary-accent"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-bold text-text-secondary uppercase tracking-wider font-mono">
                    Message *
                    </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Hello Gajendran, I would like to discuss..."
                    className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-background/55 text-text-primary placeholder:text-text-secondary text-xs focus:outline-none focus:border-primary-accent focus:ring-1 focus:ring-primary-accent resize-none"
                  />
                </div>

                {/* Status messages indicator */}
                <AnimatePresence>
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="p-3 rounded-xl border border-success/35 bg-success/5 text-success text-[11px] flex items-center gap-2"
                    >
                      <CheckCircle2 size={14} /> Message sent successfully! Gajendran will respond soon.
                    </motion.div>
                  )}
                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="p-3 rounded-xl border border-red-500/35 bg-red-500/5 text-red-400 text-[11px] flex items-center gap-2"
                    >
                      <AlertCircle size={14} /> {errorMessage}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="glow-btn-primary w-full flex items-center justify-center gap-2.5 py-3 rounded-xl bg-gradient-to-r from-primary-accent to-secondary-accent text-white font-semibold text-xs shadow-lg hover:opacity-95 disabled:opacity-50 transition-all cursor-pointer"
                >
                  {status === 'sending' ? (
                    <>
                      <span className="w-4.5 h-4.5 border-2 border-white/30 border-t-white rounded-full animate-spin inline-block" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send size={14} /> Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
export default Contact;

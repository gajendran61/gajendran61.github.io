import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu } from 'lucide-react';

const LOG_ITEMS = [
  'INITIALIZING SYSTEM CORES...',
  'BOOTING MODEL OPTIMIZER...',
  'LOADING WEIGHTS & BIASES...',
  'CALIBRATING HYPERPARAMETERS...',
  'CONNECTING NEURAL PATHWAYS...',
  'PORTFOLIO AGENT READY.'
];

export const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Fill progress bar over 2.2 seconds
    const intervalTime = 22;
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsVisible(false);
            setTimeout(onComplete, 500); // give time for exit animations
          }, 400);
          return 100;
        }
        return prev + 1;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  // Alternate typing log labels
  useEffect(() => {
    if (progress > 15 && logIndex === 0) setLogIndex(1);
    if (progress > 35 && logIndex === 1) setLogIndex(2);
    if (progress > 55 && logIndex === 2) setLogIndex(3);
    if (progress > 75 && logIndex === 3) setLogIndex(4);
    if (progress > 95 && logIndex === 4) setLogIndex(5);
  }, [progress, logIndex]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 bg-[#050816] flex flex-col items-center justify-center font-mono text-white p-6"
        >
          <div className="max-w-sm w-full flex flex-col items-center text-center space-y-6">
            {/* Spinning CPU core icon */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
              className="p-3.5 rounded-2xl bg-primary-accent/10 border border-primary-accent/35 text-highlight shadow-lg shadow-primary-accent/10"
            >
              <Cpu size={28} className="animate-pulse" />
            </motion.div>

            {/* Percentage Text */}
            <div className="space-y-1">
              <h3 className="text-sm font-semibold tracking-widest text-text-secondary uppercase">
                Synthesizing Interface
              </h3>
              <h2 className="text-3xl font-extrabold text-text-primary font-display tracking-tight">
                {progress}%
              </h2>
            </div>

            {/* Progress loading bar */}
            <div className="w-full h-1.5 rounded-full bg-white/5 border border-white/10 overflow-hidden relative">
              <motion.div
                className="h-full bg-gradient-to-r from-primary-accent via-highlight to-secondary-accent"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Simulated process log terminal */}
            <div className="h-6 flex items-center justify-center">
              <motion.p
                key={logIndex}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-[10px] text-highlight tracking-widest font-mono font-medium"
              >
                {LOG_ITEMS[logIndex]}
              </motion.p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
export default LoadingScreen;

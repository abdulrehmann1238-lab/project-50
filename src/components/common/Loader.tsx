'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Elegant incremental loading under 2 seconds
    const duration = 1800; // 1.8 seconds
    const intervalTime = 30;
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsDone(true);
            setTimeout(onComplete, 800); // Wait for exit animation
          }, 200);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  // Logo character stagger variants
  const logoText = "ATELIER";
  const letterVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        delay: i * 0.08,
        duration: 0.8,
        ease: [0.215, 0.61, 0.355, 1] as [number, number, number, number], // Cubic bezier ease-out
      },
    }),
  };

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-black px-6 py-12 lg:px-16 lg:py-20 select-none pointer-events-none"
          initial={{ opacity: 1 }}
          exit={{ 
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
            transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] as [number, number, number, number] } 
          }}
          style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' }}
        >
          {/* Top Row: Brand Pillars */}
          <div className="flex justify-between items-start">
            <span className="text-[10px] tracking-[0.3em] text-stone font-sans uppercase">
              EST. 2026
            </span>
            <div className="flex gap-1 items-center">
              {/* Minimal Animated Soundwave Indicator */}
              <div className="flex items-end gap-[2px] h-3 w-6">
                {[1, 2, 3, 4, 5].map((i) => (
                  <motion.div
                    key={i}
                    className="w-[2px] bg-warm-white"
                    animate={{
                      height: ["20%", "100%", "20%"]
                    }}
                    transition={{
                      duration: 0.8 + i * 0.15,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                ))}
              </div>
              <span className="text-[9px] tracking-[0.2em] text-stone uppercase ml-2">
                AUDIO AMBIENCE ACTIVE
              </span>
            </div>
          </div>

          {/* Center Row: Brand Name & Slogan */}
          <div className="text-center flex flex-col items-center">
            <div className="overflow-hidden flex justify-center mb-6">
              {logoText.split("").map((char, index) => (
                <motion.span
                  key={index}
                  custom={index}
                  variants={letterVariants}
                  initial="hidden"
                  animate="visible"
                  className="text-4xl md:text-7xl font-sans tracking-[0.35em] font-light text-warm-white inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </div>
            
            <motion.p 
              className="text-[11px] md:text-xs tracking-[0.5em] text-stone font-light uppercase"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 1 }}
            >
              COFFEE &bull; AUTOMOTIVE &bull; EXPEDITIONS
            </motion.p>
          </div>

          {/* Bottom Row: Loading Bar and Counter */}
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-end text-warm-white font-sans text-xs">
              <span className="text-stone tracking-widest uppercase text-[10px]">
                INITIALIZING CORE ASSETS
              </span>
              <span className="font-light tabular-nums tracking-widest">
                {Math.round(progress)}%
              </span>
            </div>
            
            {/* Minimalist Progress Line */}
            <div className="h-[1px] w-full bg-charcoal relative overflow-hidden">
              <motion.div 
                className="h-full bg-warm-white absolute top-0 left-0"
                style={{ width: `${progress}%` }}
                transition={{ ease: "linear" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

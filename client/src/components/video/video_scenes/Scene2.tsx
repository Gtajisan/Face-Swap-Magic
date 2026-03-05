import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { elementAnimations } from '@/lib/video/animations';

export function Scene2() {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    setShowContent(false);
    const t = setTimeout(() => setShowContent(true), 500);
    return () => clearTimeout(t);
  }, []);

  const expertise = [
    "API Architecture",
    "Server-Side Logic", 
    "Database Optimization",
    "Cloud Integration"
  ];

  return (
    <motion.div 
      className="absolute inset-0 flex items-center justify-center bg-zinc-900 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div 
        className="absolute inset-0 opacity-20"
        animate={{
          background: [
            'radial-gradient(circle at 20% 20%, #3b82f6 0%, transparent 50%)',
            'radial-gradient(circle at 80% 80%, #06b6d4 0%, transparent 50%)',
            'radial-gradient(circle at 20% 20%, #3b82f6 0%, transparent 50%)',
          ]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />

      <div className="relative z-10 w-full h-full px-[6vw] flex flex-col justify-center gap-[4vw]">
        <AnimatePresence>
          {showContent && (
            <motion.div
              initial="hidden"
              animate="visible"
              variants={elementAnimations.fadeUp}
              className="space-y-[2vw]"
            >
              <motion.div 
                className="inline-block px-[1.5vw] py-[0.5vw] rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-[1vw] font-medium"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                DEVELOPER PROFILE
              </motion.div>
              
              <h2 className="text-[4.5vw] font-bold text-white leading-tight tracking-tight max-w-[80%]">
                Farhan Muh Tasim <br/>
                <span className="text-blue-500 text-[3vw]">Self-Taught Programmer</span>
              </h2>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-2 gap-[2vw] max-w-4xl">
          {expertise.map((item, i) => (
            <AnimatePresence key={item}>
              {showContent && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + (i * 0.1) }}
                  className="flex items-center gap-[1vw] bg-white/5 p-[1.5vw] rounded-[1vw] border border-white/10 backdrop-blur-sm"
                >
                  <div className="w-[0.5vw] h-[0.5vw] rounded-full bg-blue-500" />
                  <span className="text-zinc-300 text-[1.4vw] font-light">{item}</span>
                </motion.div>
              )}
            </AnimatePresence>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

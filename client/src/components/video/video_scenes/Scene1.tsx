import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import guyImage from '@assets/fb2085ec-5671-4bab-bbd0-b950375bdbc1_1772780017874.jpg';
import { elementAnimations } from '@/lib/video/animations';

export function Scene1() {
  const [showText, setShowText] = useState(false);
  const [showImage, setShowImage] = useState(false);
  const [showAccent, setShowAccent] = useState(false);

  useEffect(() => {
    setShowText(false);
    setShowImage(false);
    setShowAccent(false);

    const t1 = setTimeout(() => setShowImage(true), 400);
    const t2 = setTimeout(() => setShowAccent(true), 800);
    const t3 = setTimeout(() => setShowText(true), 1200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 flex items-center justify-center bg-zinc-950 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Background gradients */}
      <motion.div 
        className="absolute w-[120vw] h-[120vh] rounded-full opacity-30 blur-[100px]"
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.3) 0%, rgba(15,23,42,0) 70%)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, 30, 0]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      <div className="relative z-10 w-full h-full px-[4vw] flex flex-row items-center justify-between gap-[3vw]">
        
        {/* Left content */}
        <div className="flex-1 space-y-[2vw]">
          <AnimatePresence mode="wait">
            {showAccent && (
              <motion.div
                key="accent"
                initial={{ scaleX: 0, originX: 0 }}
                animate={{ scaleX: 1 }}
                exit={{ scaleX: 0, originX: 1 }}
                transition={{ duration: 0.8, ease: "circOut" }}
                className="h-[0.25vw] w-[6vw] bg-blue-500"
              />
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {showText && (
              <motion.div
                key="text"
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={elementAnimations.fadeUp}
                className="space-y-[1vw]"
              >
                <h1 className="text-[5vw] font-bold text-white tracking-tighter" style={{ fontFamily: 'var(--font-display)' }}>
                  PORTRAIT
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                    IDENTITY
                  </span>
                </h1>
                <p className="text-[1.5vw] text-zinc-400 max-w-[90%] font-light" style={{ fontFamily: 'var(--font-body)' }}>
                  Matching proportions, features, and hairstyle with precise attention to detail.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right image container */}
        <div className="flex-1 relative w-full h-[80vh] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {showImage && (
              <motion.div
                key="image"
                initial={{ opacity: 0, scale: 0.8, rotateY: 30, x: 100 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0, x: 0 }}
                exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className="absolute inset-0 rounded-[1.5vw] overflow-hidden shadow-2xl"
                style={{
                  boxShadow: '0 25px 50px -12px rgba(59, 130, 246, 0.25)',
                  aspectRatio: '4/5'
                }}
              >
                <img 
                  src={guyImage} 
                  alt="Reference Portrait" 
                  className="w-full h-full object-cover"
                />
                
                {/* Image overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
                
                {/* Scanning line effect */}
                <motion.div 
                  className="absolute left-0 right-0 h-[0.25vw] bg-cyan-400/50 blur-[0.1vw]"
                  animate={{
                    top: ['0%', '100%', '0%']
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </motion.div>
  );
}

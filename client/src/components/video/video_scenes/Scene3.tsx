import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export function Scene3() {
  const [showHUD, setShowHUD] = useState(false);

  useEffect(() => {
    setShowHUD(false);
    const t = setTimeout(() => setShowHUD(true), 1000);
    return () => clearTimeout(t);
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 bg-black overflow-hidden flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1, filter: 'blur(20px)' }}
      transition={{ duration: 1.5 }}
    >
      <motion.div 
        className="absolute inset-0"
        initial={{ scale: 1 }}
        animate={{ scale: 1.1 }}
        transition={{ duration: 10, ease: "linear" }}
      >
        <video 
          src="/videos/tech-creator.mp4" 
          autoPlay 
          loop 
          muted 
          className="w-full h-full object-cover opacity-80"
        />
      </motion.div>

      <div className="absolute inset-0 bg-radial-gradient(circle, transparent 40%, rgba(0,0,0,0.8) 100%) pointer-events-none" />
      
      <AnimatePresence>
        {showHUD && (
          <>
            <motion.div 
              className="absolute w-[20vw] h-[20vw] border-[2px] border-cyan-500/30 rounded-full flex items-center justify-center"
              initial={{ scale: 0, opacity: 0, rotate: -180 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 1, ease: "circOut" }}
            >
               <motion.div 
                className="w-[80%] h-[80%] border-t-[4px] border-cyan-400 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>

            <motion.div 
              className="absolute bottom-[5vh] left-[5vw] right-[5vw] flex justify-between items-end"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
            >
              <div className="space-y-[0.5vw]">
                <div className="text-cyan-400 font-mono text-[0.8vw] tracking-widest uppercase">Distributed Systems Core</div>
                <div className="h-[0.4vw] w-[15vw] bg-zinc-800 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-cyan-500"
                    initial={{ width: "0%" }}
                    animate={{ width: "92%" }}
                    transition={{ duration: 2, delay: 1.5 }}
                  />
                </div>
                <div className="text-white font-bold text-[2vw]">FARHAN MUH TASIM</div>
              </div>

              <div className="text-right font-mono text-cyan-500/80 text-[1vw]">
                <div>LOC: Chattagram, BD</div>
                <div>PHIL: Code solves problems</div>
                <div>FOCUS: Distributed Systems</div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </motion.div>
  );
}

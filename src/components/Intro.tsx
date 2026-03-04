import { motion } from 'motion/react';
import { useEffect } from 'react';

export default function Intro({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3500); // 3.5 seconds total before starting exit
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-white text-black"
      initial={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="relative w-64 h-64">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          {/* Cross Lines */}
          <motion.line 
            x1="30" y1="30" x2="170" y2="170" 
            stroke="currentColor" strokeWidth="3" strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, ease: "easeInOut" }}
          />
          <motion.line 
            x1="170" y1="30" x2="30" y2="170" 
            stroke="currentColor" strokeWidth="3" strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, ease: "easeInOut" }}
          />
          
          {/* S */}
          <motion.text 
            x="45" y="115" 
            fontSize="50" fontWeight="400" fill="currentColor" textAnchor="middle" fontFamily="sans-serif"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            S
          </motion.text>
          
          {/* K */}
          <motion.text 
            x="155" y="115" 
            fontSize="50" fontWeight="400" fill="currentColor" textAnchor="middle" fontFamily="sans-serif"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            K
          </motion.text>
          
          {/* >_ */}
          <motion.text 
            x="100" y="60" 
            fontSize="30" fontWeight="bold" fill="currentColor" textAnchor="middle" fontFamily="monospace"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.5 }}
          >
            &gt;_
          </motion.text>
          
          {/* Knight */}
          <motion.text 
            x="100" y="165" 
            fontSize="40" fill="currentColor" textAnchor="middle" fontFamily="sans-serif"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.5 }}
          >
            ♞
          </motion.text>
        </svg>
      </div>
    </motion.div>
  );
}

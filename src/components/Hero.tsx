import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden px-4">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-[128px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-zinc-500 rounded-full mix-blend-overlay filter blur-[128px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 4 }} // Wait for intro
        >
          <h2 className="text-zinc-400 tracking-[0.3em] uppercase text-sm md:text-base mb-4 font-mono">
            Modern College Student
          </h2>
        </motion.div>

        <motion.h1 
          className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter uppercase font-display"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 4.2, ease: [0.16, 1, 0.3, 1] }}
        >
          Sudhish <br className="md:hidden" />
          <span className="text-stroke">Koonja</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 4.8 }}
          className="mt-8 flex items-center justify-center gap-4 text-zinc-400 font-mono text-sm"
        >
          <span>&gt;_ Flacq</span>
          <span className="w-1 h-1 bg-zinc-600 rounded-full" />
          <span>A-Level Candidate</span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 5.5, duration: 1 }}
      >
        <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Scroll</span>
        <motion.div 
          className="w-[1px] h-12 bg-gradient-to-b from-zinc-500 to-transparent"
          animate={{ scaleY: [0, 1, 0], transformOrigin: ["top", "top", "bottom"] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}

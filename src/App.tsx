import { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import Intro from './components/Intro';
import Hero from './components/Hero';
import Bio from './components/Bio';
import CustomCursor from './components/CustomCursor';

export default function App() {
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    // Lock scroll during intro
    if (!introDone) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [introDone]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-white selection:text-black">
      <CustomCursor />
      
      <AnimatePresence>
        {!introDone && <Intro onComplete={() => setIntroDone(true)} />}
      </AnimatePresence>

      <main>
        <Hero />
        <Bio />
      </main>
    </div>
  );
}

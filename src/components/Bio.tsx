import { motion } from 'motion/react';
import { Terminal, BookOpen, BrainCircuit } from 'lucide-react';

export default function Bio() {
  return (
    <section className="py-32 px-4 md:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight font-display">
            About <span className="text-zinc-500">Me.</span>
          </h2>
          <div className="space-y-6 text-lg md:text-xl text-zinc-300 leading-relaxed font-light">
            <p>
              I am a modern college student based in <span className="text-white font-medium">Flacq</span>, currently pursuing my <span className="text-white font-medium">A-Levels</span>.
            </p>
            <p>
              Driven by curiosity and a passion for problem-solving, I blend analytical thinking with creative execution. Whether it's decoding complex concepts or strategizing the next move, I approach challenges with a <span className="italic">knight's precision</span> and a <span className="italic">programmer's logic</span>.
            </p>
          </div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          {/* Card 1 */}
          <div className="p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800/50 backdrop-blur-sm hover:bg-zinc-900 transition-colors">
            <Terminal className="w-8 h-8 mb-4 text-zinc-400" />
            <h3 className="text-xl font-semibold mb-2">Technology</h3>
            <p className="text-zinc-400 text-sm">Embracing the digital frontier and modern computing.</p>
          </div>
          
          {/* Card 2 */}
          <div className="p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800/50 backdrop-blur-sm hover:bg-zinc-900 transition-colors sm:translate-y-8">
            <BrainCircuit className="w-8 h-8 mb-4 text-zinc-400" />
            <h3 className="text-xl font-semibold mb-2">Strategy</h3>
            <p className="text-zinc-400 text-sm">Thinking multiple steps ahead, much like a game of chess.</p>
          </div>

          {/* Card 3 */}
          <div className="p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800/50 backdrop-blur-sm hover:bg-zinc-900 transition-colors sm:col-span-2">
            <BookOpen className="w-8 h-8 mb-4 text-zinc-400" />
            <h3 className="text-xl font-semibold mb-2">A-Level Studies</h3>
            <p className="text-zinc-400 text-sm">Dedicated to academic excellence at Modern College, Flacq.</p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

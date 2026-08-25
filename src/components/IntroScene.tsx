import React from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/storyData';
import { AccentTheme } from '../types';
import { THEME_CONFIGS } from '../utils/theme';
import { 
  ChevronDown, 
  Terminal, 
  Layers, 
  Cpu, 
  Compass, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { audio } from '../utils/audio';

interface IntroSceneProps {
  theme: AccentTheme;
  onExploreClick: () => void;
}

export const IntroScene: React.FC<IntroSceneProps> = ({ theme, onExploreClick }) => {
  const themeConfig = THEME_CONFIGS[theme];

  // Container motion stagger variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <section 
      id="intro" 
      className="relative min-h-[95vh] flex flex-col justify-center items-center text-center px-4 sm:px-6 pt-24 pb-16"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto flex flex-col items-center"
      >
        {/* Availability / Editorial Meta Tag */}
        <motion.div 
          variants={itemVariants}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs font-mono-code text-slate-300 shadow-md backdrop-blur-sm mb-6"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: themeConfig.accent }}></span>
            <span className="relative inline-flex rounded-full h-2 w-2" style={{ backgroundColor: themeConfig.accent }}></span>
          </span>
          <span className="tracking-wide">AN INTERACTIVE CAREER CHRONICLE</span>
          <span className="text-slate-600">•</span>
          <span className="text-slate-400">2017 — 2026+</span>
        </motion.div>

        {/* Primary Name Display Heading with Bold Display styling */}
        <motion.h1 
          variants={itemVariants}
          className="font-display-bold text-6xl sm:text-8xl md:text-9xl uppercase tracking-tighter text-white font-black leading-[0.9] mb-4 drop-shadow-sm"
        >
          {PERSONAL_INFO.name}
        </motion.h1>

        {/* Subtitle / Role */}
        <motion.div variants={itemVariants} className="mb-6">
          <p className="font-heading-bold text-base sm:text-xl md:text-2xl uppercase tracking-widest font-extrabold" style={{ color: themeConfig.accent }}>
            {PERSONAL_INFO.role}
          </p>
        </motion.div>

        {/* Identity Statement (Narrative Prose) */}
        <motion.p 
          variants={itemVariants}
          className="text-lg sm:text-xl text-slate-300 max-w-2xl font-normal leading-relaxed mb-10 text-balance"
        >
          {PERSONAL_INFO.identityStatement}
        </motion.p>

        {/* Interactive Narrative Focus Pills */}
        <motion.div 
          variants={itemVariants}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-2xl mb-12"
        >
          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#16191D] border border-white/10 text-left hover:border-white/20 transition-all shadow-md">
            <div className="p-2 rounded-lg bg-black/40 text-slate-300 border border-white/5">
              <Layers size={18} style={{ color: themeConfig.accent }} />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-100 uppercase tracking-tight">Zero-Latency Systems</div>
              <div className="text-[11px] text-slate-400 font-mono-code">WebGL • Wasm • Canvas</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#16191D] border border-white/10 text-left hover:border-white/20 transition-all shadow-md">
            <div className="p-2 rounded-lg bg-black/40 text-slate-300 border border-white/5">
              <Cpu size={18} style={{ color: themeConfig.accent }} />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-100 uppercase tracking-tight">Generative Spatial UX</div>
              <div className="text-[11px] text-slate-400 font-mono-code">Node-graphs • AI Canvas</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#16191D] border border-white/10 text-left hover:border-white/20 transition-all shadow-md">
            <div className="p-2 rounded-lg bg-black/40 text-slate-300 border border-white/5">
              <Compass size={18} style={{ color: themeConfig.accent }} />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-100 uppercase tracking-tight">Design Systems</div>
              <div className="text-[11px] text-slate-400 font-mono-code">AST Tokens • 42 Surfaces</div>
            </div>
          </div>
        </motion.div>

        {/* Narrative Scroll Action / CTA Button */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4">
          <button
            onClick={() => {
              audio.playChime(600, 'sine', 0.2);
              onExploreClick();
            }}
            className="group relative inline-flex items-center gap-3 px-7 py-3.5 rounded-full font-medium text-sm text-slate-950 font-semibold transition-all duration-300 shadow-xl hover:scale-105"
            style={{ 
              backgroundColor: themeConfig.accent,
              boxShadow: `0 0 24px -2px ${themeConfig.accentGlow}`
            }}
          >
            <span>Begin the Journey</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>

          <span className="text-xs text-slate-500 font-mono-code">
            or scroll to navigate scenes
          </span>
        </motion.div>
      </motion.div>

      {/* Animated Scroll-Down Cue */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => {
          audio.playTick(600, 0.03);
          onExploreClick();
        }}
      >
        <span className="text-[10px] font-mono-code uppercase tracking-widest text-slate-500">
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="p-1 rounded-full border border-slate-800 bg-slate-900/60 text-slate-400"
        >
          <ChevronDown size={14} style={{ color: themeConfig.accent }} />
        </motion.div>
      </motion.div>
    </section>
  );
};

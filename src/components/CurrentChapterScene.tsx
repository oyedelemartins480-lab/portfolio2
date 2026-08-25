import React from 'react';
import { motion } from 'motion/react';
import { CURRENT_PURSUITS, TESTIMONIALS } from '../data/storyData';
import { AccentTheme } from '../types';
import { THEME_CONFIGS } from '../utils/theme';
import { 
  Compass, 
  Sparkles, 
  ArrowUpRight, 
  Radio, 
  GitPullRequest, 
  BookMarked,
  Quote
} from 'lucide-react';
import { audio } from '../utils/audio';

interface CurrentChapterSceneProps {
  theme: AccentTheme;
}

export const CurrentChapterScene: React.FC<CurrentChapterSceneProps> = ({ theme }) => {
  const themeConfig = THEME_CONFIGS[theme];

  return (
    <section 
      id="horizon" 
      className="relative min-h-[90vh] flex items-center justify-center py-24 px-4 sm:px-6 z-10"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start mb-12"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-mono-code uppercase font-bold tracking-widest bg-[#16191D] border border-white/10 text-white shadow-sm">
              <Radio size={12} className="animate-pulse" style={{ color: themeConfig.accent }} />
              <span>THE STORY CONTINUES • 2026 &amp; BEYOND</span>
            </span>
            <div className="h-px w-16 bg-white/10" />
          </div>

          <h2 className="font-display-bold text-4xl sm:text-6xl md:text-7xl uppercase tracking-tighter text-white font-black leading-[0.95] mb-3">
            The Active Horizon
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 font-sans max-w-2xl font-medium">
            Currently exploring spatial multi-agent interfaces, zero-sync local compute, and authoring editorial design patterns for generative AI.
          </p>
        </motion.div>

        {/* Current Pursuits Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {CURRENT_PURSUITS.map((pursuit, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => audio.playTick(1050 + idx * 50, 0.02)}
              className="group relative p-6 rounded-2xl bg-[#16191D] hover:bg-[#1C2025] border border-white/10 hover:border-white/20 transition-all duration-300 shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono-code uppercase tracking-wider text-zinc-400 font-bold bg-black/40 px-2.5 py-1 rounded-full border border-white/10">
                    {pursuit.category}
                  </span>
                  <span 
                    className="text-[10px] font-mono-code font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                    style={{ 
                      backgroundColor: themeConfig.accentBg, 
                      color: themeConfig.accent 
                    }}
                  >
                    {pursuit.status}
                  </span>
                </div>

                <h3 className="text-lg font-heading-bold text-white uppercase tracking-tight mb-2 transition-colors">
                  {pursuit.title}
                </h3>

                <p className="text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed mb-6">
                  {pursuit.description}
                </p>
              </div>

              {/* Progress Indicator */}
              <div className="pt-4 border-t border-white/10 flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-[11px] font-mono-code text-zinc-400 font-bold uppercase tracking-wider">
                  <span>Milestone Completion</span>
                  <span className="font-black text-white">{pursuit.progress}%</span>
                </div>
                <div className="h-2 w-full bg-black/50 rounded-full overflow-hidden border border-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${pursuit.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: themeConfig.accent }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Peer Testimonials / Impact Quotes */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {TESTIMONIALS.map((t, idx) => (
            <div 
              key={idx}
              className="p-6 sm:p-7 rounded-2xl bg-[#13161A] border border-white/10 shadow-lg relative overflow-hidden flex flex-col justify-between"
            >
              <Quote className="absolute top-4 right-4 text-zinc-800 pointer-events-none" size={40} />
              <p className="text-sm sm:text-base text-zinc-200 italic font-medium leading-relaxed mb-6 relative z-10">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div 
                  className="h-9 w-9 rounded-full flex items-center justify-center font-black text-xs text-black font-display-bold"
                  style={{ backgroundColor: themeConfig.accent }}
                >
                  {t.author.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-tight">{t.author}</h4>
                  <p className="text-[11px] text-zinc-400 font-mono-code">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

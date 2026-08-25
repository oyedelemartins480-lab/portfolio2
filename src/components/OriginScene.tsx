import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ORIGIN_DATA } from '../data/storyData';
import { AccentTheme } from '../types';
import { THEME_CONFIGS } from '../utils/theme';
import { 
  GraduationCap, 
  Sparkles, 
  Flame, 
  Terminal, 
  Code2, 
  Play,
  RotateCcw,
  BookOpen
} from 'lucide-react';
import { audio } from '../utils/audio';

interface OriginSceneProps {
  theme: AccentTheme;
}

export const OriginScene: React.FC<OriginSceneProps> = ({ theme }) => {
  const themeConfig = THEME_CONFIGS[theme];
  const [activeTab, setActiveTab] = useState<'snippet' | 'artifacts'>('artifacts');
  const [particlePulse, setParticlePulse] = useState(0);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap': return <GraduationCap size={20} className="text-slate-300" />;
      case 'Sparkles': return <Sparkles size={20} className="text-slate-300" />;
      case 'Flame': return <Flame size={20} className="text-slate-300" />;
      default: return <BookOpen size={20} className="text-slate-300" />;
    }
  };

  return (
    <section 
      id="origin" 
      className="relative min-h-[90vh] flex items-center justify-center py-24 px-4 sm:px-6 z-10"
    >
      <div className="max-w-5xl mx-auto w-full">
        {/* Section Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start mb-12"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="px-3.5 py-1 rounded-full text-xs font-mono-code uppercase font-bold tracking-widest bg-[#16191D] border border-white/10 text-white shadow-sm">
              ORIGIN STORY • {ORIGIN_DATA.year}
            </span>
            <div className="h-px w-16 bg-white/10" />
          </div>

          <h2 className="font-display-bold text-4xl sm:text-6xl md:text-7xl uppercase tracking-tighter text-white font-black leading-[0.95] mb-3">
            {ORIGIN_DATA.title}
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 font-sans max-w-xl font-medium">
            {ORIGIN_DATA.subtitle}
          </p>
        </motion.div>

        {/* Narrative & Interactive Illustrative Artifact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Story Prose (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <div className="p-6 sm:p-8 rounded-2xl bg-[#16191D]/90 border border-white/10 backdrop-blur-sm shadow-xl relative overflow-hidden">
              <div 
                className="absolute -top-20 -left-20 w-48 h-48 rounded-full opacity-15 blur-3xl pointer-events-none"
                style={{ backgroundColor: themeConfig.accent }}
              />

              <p className="text-base sm:text-lg text-zinc-200 leading-relaxed font-normal mb-6 first-letter:text-5xl first-letter:font-black first-letter:mr-3 first-letter:float-left first-letter:leading-none first-letter:uppercase" style={{ firstLetter: { color: themeConfig.accent } }}>
                {ORIGIN_DATA.story}
              </p>

              <blockquote className="border-l-2 pl-4 py-1 text-sm sm:text-base text-zinc-300 italic font-medium border-white/20">
                &ldquo;Software shouldn&apos;t feel like filling out forms. It should feel like playing a Stradivarius.&rdquo;
              </blockquote>
            </div>

            {/* Spark Milestones / Key Artifacts */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {ORIGIN_DATA.sparkArtifacts.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                  className="p-4 rounded-xl bg-[#13161A] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between shadow-md"
                >
                  <div className="p-2 w-fit rounded-lg bg-black/40 border border-white/10 mb-3" style={{ color: themeConfig.accent }}>
                    {getIcon(item.icon)}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-tight mb-1">{item.label}</h4>
                    <p className="text-[11px] text-zinc-400 font-mono-code leading-snug">{item.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Illustrative Artifact (Interactive Retro-Terminal & Physics Canvas) (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="rounded-2xl bg-slate-950 border border-slate-800 shadow-2xl overflow-hidden flex flex-col">
              {/* Terminal Window Bar */}
              <div className="px-4 py-3 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <div className="h-3 w-3 rounded-full bg-amber-500/80" />
                  <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-xs font-mono-code text-slate-400">canvas_spark_2017.ts</span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => {
                      audio.playTick(950, 0.04);
                      setParticlePulse(p => p + 1);
                    }}
                    className="p-1 rounded text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors text-xs flex items-center gap-1 font-mono-code"
                    title="Re-run physics simulation"
                  >
                    <Play size={12} style={{ color: themeConfig.accent }} />
                    <span>Run</span>
                  </button>
                </div>
              </div>

              {/* Code display with syntax aesthetics */}
              <div className="p-4 bg-slate-950/90 font-mono-code text-xs text-slate-300 leading-relaxed overflow-x-auto">
                <div className="text-slate-500 mb-2">// 2017: First procedural particle field generator</div>
                <div className="text-purple-400">function <span className="text-amber-300">initParticleField</span>(ctx: Canvas) &#123;</div>
                <div className="pl-4 text-slate-400">const particles = [];</div>
                <div className="pl-4 text-cyan-300">for <span className="text-slate-300">(let i = 0; i &lt; 256; i++) &#123;</span></div>
                <div className="pl-8 text-slate-300">particles.push(&#123; x: Math.random(), velocity: 0.618 &#125;);</div>
                <div className="pl-4 text-slate-300">&#125;</div>
                <div className="pl-4 text-emerald-400">// Frame render loop @ 60 FPS guaranteed</div>
                <div className="pl-4 text-sky-400">requestAnimationFrame(renderLoop);</div>
                <div className="text-purple-400">&#125;</div>
              </div>

              {/* Live Interactive Physics Canvas Simulation */}
              <div className="relative h-44 bg-slate-950 border-t border-slate-800 flex items-center justify-center overflow-hidden">
                <div 
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: 'radial-gradient(circle at center, #334155 1px, transparent 1px)',
                    backgroundSize: '16px 16px'
                  }}
                />

                {/* Animated Orbits */}
                <div className="relative flex items-center justify-center">
                  {[1, 2, 3].map((ring) => (
                    <motion.div
                      key={`${ring}-${particlePulse}`}
                      animate={{ rotate: ring % 2 === 0 ? 360 : -360 }}
                      transition={{ repeat: Infinity, duration: 10 + ring * 4, ease: "linear" }}
                      className="absolute rounded-full border border-dashed"
                      style={{
                        width: `${ring * 64}px`,
                        height: `${ring * 64}px`,
                        borderColor: ring === 2 ? themeConfig.accentBorder : 'rgba(51, 65, 85, 0.4)'
                      }}
                    >
                      <div 
                        className="absolute -top-1 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full shadow-lg"
                        style={{ backgroundColor: themeConfig.accent }}
                      />
                    </motion.div>
                  ))}

                  {/* Center Node */}
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                    className="relative z-10 h-10 w-10 rounded-full flex items-center justify-center shadow-lg border"
                    style={{ 
                      backgroundColor: themeConfig.accentBg,
                      borderColor: themeConfig.accentBorder,
                      color: themeConfig.accent
                    }}
                  >
                    <Code2 size={18} />
                  </motion.div>
                </div>

                <div className="absolute bottom-2 right-3 text-[10px] font-mono-code text-slate-500">
                  status: compiled • 60.0 fps
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

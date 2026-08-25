import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { AccentTheme } from '../types';
import { THEME_CONFIGS } from '../utils/theme';
import { audio } from '../utils/audio';
import { 
  Volume2, 
  VolumeX, 
  FileText, 
  Sparkles,
  Compass,
  ArrowUp
} from 'lucide-react';

interface StoryHUDProps {
  currentTheme: AccentTheme;
  onThemeChange: (theme: AccentTheme) => void;
  onOpenResumeModal: () => void;
}

const CHAPTERS = [
  { id: 'intro', label: 'Prologue', title: 'Intro' },
  { id: 'origin', label: '2017', title: 'The Spark' },
  { id: 'milestone-1', label: '2019', title: 'Vector' },
  { id: 'milestone-2', label: '2021', title: 'Chronos' },
  { id: 'milestone-3', label: '2023', title: 'Apex' },
  { id: 'skills', label: 'Arsenal', title: 'Skills' },
  { id: 'horizon', label: '2026+', title: 'Horizon' },
  { id: 'epilogue', label: 'Epilogue', title: 'Contact' },
];

export const StoryHUD: React.FC<StoryHUDProps> = ({
  currentTheme,
  onThemeChange,
  onOpenResumeModal,
}) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [activeSection, setActiveSection] = useState<string>('intro');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [scrollPercent, setScrollPercent] = useState<number>(0);
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      setScrollPercent(Math.round(latest * 100));
      setShowBackToTop(latest > 0.15);

      // Determine active section based on scroll position
      const sectionElements = CHAPTERS.map((c) => ({
        id: c.id,
        el: document.getElementById(c.id)
      }));

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const item = sectionElements[i];
        if (item.el) {
          const rect = item.el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    });

    return () => unsubscribe();
  }, [scrollYProgress]);

  const handleSoundToggle = () => {
    const nextState = audio.toggleSound();
    setSoundEnabled(nextState);
  };

  const scrollToSection = (id: string) => {
    audio.playTick(900, 0.04);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const themeConfig = THEME_CONFIGS[currentTheme];

  return (
    <>
      {/* 1. Top Persistent Reading & Narrative Progress Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none no-print">
        {/* Background glow bar */}
        <div className="h-1 w-full bg-slate-900/60 backdrop-blur-md">
          <motion.div
            className="h-full origin-left transition-colors duration-500"
            style={{
              scaleX: scaleX,
              backgroundColor: themeConfig.accent,
              boxShadow: `0 0 12px ${themeConfig.accent}`
            }}
          />
        </div>

        {/* Top Floating Glass Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between pointer-events-auto">
          {/* Logo / Monogram + Live chapter status */}
          <div className="flex items-center gap-3 bg-[#13161A]/90 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 shadow-xl">
            <button
              onClick={() => scrollToSection('intro')}
              className="flex items-center gap-2 text-xs font-mono-code font-bold hover:opacity-80 transition-opacity"
            >
              <span className="flex h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: themeConfig.accent }} />
              <span className="text-white font-black tracking-widest uppercase">AR.NARRATIVE</span>
            </button>
            <span className="text-zinc-600">/</span>
            <span className="text-[11px] font-mono-code text-zinc-400 hidden sm:inline">
              CH: <strong className="text-white uppercase font-bold tracking-wider">{CHAPTERS.find(c => c.id === activeSection)?.title || 'PROLOGUE'}</strong>
            </span>
            <span className="text-[11px] font-mono-code px-2 py-0.5 rounded bg-black/40 text-zinc-300 border border-white/10 font-bold">
              {scrollPercent}%
            </span>
          </div>

          {/* Right Action Controls: Accent, Audio, Resume PDF */}
          <div className="flex items-center gap-2 bg-[#13161A]/90 backdrop-blur-md p-1.5 rounded-full border border-white/10 shadow-xl">
            {/* Color Accent Picker */}
            <div className="flex items-center px-1.5 gap-1.5 border-r border-white/10 pr-2.5 mr-1">
              {(['cyan', 'amber', 'emerald', 'violet'] as AccentTheme[]).map((themeKey) => {
                const isSelected = currentTheme === themeKey;
                return (
                  <button
                    key={themeKey}
                    onClick={() => {
                      onThemeChange(themeKey);
                      audio.playTick(1100, 0.03);
                    }}
                    title={`Switch accent to ${THEME_CONFIGS[themeKey].name}`}
                    className={`h-4 w-4 rounded-full transition-transform duration-200 ${
                      isSelected ? 'scale-125 ring-2 ring-white shadow-sm' : 'opacity-50 hover:opacity-100 hover:scale-110'
                    }`}
                    style={{ backgroundColor: THEME_CONFIGS[themeKey].accent }}
                  />
                );
              })}
            </div>

            {/* Audio Toggle */}
            <button
              onClick={handleSoundToggle}
              className={`p-1.5 rounded-full text-xs transition-colors ${
                soundEnabled 
                  ? 'text-blue-400 bg-blue-500/15 hover:bg-blue-500/25' 
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
              }`}
              title={soundEnabled ? 'Mute subtle interaction audio' : 'Enable tactile audio chimes'}
            >
              {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
            </button>

            {/* View Full Resume / Print Button */}
            <button
              onClick={() => {
                audio.playChime(750, 'sine', 0.2);
                onOpenResumeModal();
              }}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white text-black hover:bg-zinc-200 transition-all shadow-md"
              title="Open full structured resume for printing or PDF view"
            >
              <FileText size={13} className="text-black" />
              <span className="hidden xs:inline">Resume</span>
            </button>
          </div>
        </div>
      </header>

      {/* 2. Floating Story Navigation HUD (Right Side on Desktop) */}
      <nav 
        aria-label="Story chapter navigation"
        className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3 no-print"
      >
        <div className="bg-[#13161A]/90 backdrop-blur-md p-2.5 rounded-2xl border border-white/10 shadow-2xl flex flex-col gap-2">
          <div className="px-2.5 py-1 text-[10px] font-mono-code text-zinc-400 uppercase tracking-widest border-b border-white/10 flex items-center justify-between font-bold">
            <span className="flex items-center gap-1"><Compass size={10} /> Journey</span>
          </div>

          <div className="flex flex-col gap-1">
            {CHAPTERS.map((chap) => {
              const isActive = activeSection === chap.id;
              return (
                <button
                  key={chap.id}
                  onClick={() => scrollToSection(chap.id)}
                  className={`group relative flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-mono-code transition-all ${
                    isActive 
                      ? 'text-white font-bold' 
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                  style={{
                    backgroundColor: isActive ? themeConfig.accentBg : undefined,
                    borderLeft: isActive ? `2px solid ${themeConfig.accent}` : '2px solid transparent'
                  }}
                >
                  <span className="text-[11px] tracking-tight mr-2 uppercase font-semibold">{chap.title}</span>
                  <span className={`text-[10px] font-bold transition-opacity ${isActive ? 'opacity-100' : 'opacity-40 group-hover:opacity-80'}`}>
                    {chap.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* 3. Back to Top Floating Button */}
      {showBackToTop && (
        <motion.button
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 15 }}
          onClick={() => scrollToSection('intro')}
          className="fixed bottom-6 right-6 z-40 p-2.5 rounded-full bg-slate-900/90 hover:bg-slate-800 text-slate-300 border border-slate-700/80 shadow-xl backdrop-blur-md transition-all hover:scale-105"
          title="Scroll back to prologue"
        >
          <ArrowUp size={16} />
        </motion.button>
      )}
    </>
  );
};

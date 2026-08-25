import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SKILLS_DATA } from '../data/storyData';
import { SkillItem, AccentTheme } from '../types';
import { THEME_CONFIGS } from '../utils/theme';
import { audio } from '../utils/audio';
import { 
  Layers, 
  Code2, 
  Zap, 
  Activity, 
  Cpu, 
  Compass, 
  Palette, 
  Boxes, 
  Network, 
  Sparkles, 
  Eye, 
  BookOpen,
  Filter,
  Check
} from 'lucide-react';

interface SkillsConstellationProps {
  theme: AccentTheme;
}

export const SkillsConstellation: React.FC<SkillsConstellationProps> = ({ theme }) => {
  const themeConfig = THEME_CONFIGS[theme];
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'core' | 'spatial' | 'systems' | 'craft'>('all');
  const [hoveredSkill, setHoveredSkill] = useState<SkillItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Disciplines' },
    { id: 'core', label: 'Core Architecture' },
    { id: 'spatial', label: 'Spatial & Canvas' },
    { id: 'systems', label: 'Design Systems & Rust' },
    { id: 'craft', label: 'Accessible Craft' },
  ];

  const filteredSkills = selectedCategory === 'all' 
    ? SKILLS_DATA 
    : SKILLS_DATA.filter(s => s.category === selectedCategory);

  const renderIcon = (name: string) => {
    switch (name) {
      case 'Layers': return <Layers size={18} />;
      case 'Code2': return <Code2 size={18} />;
      case 'Zap': return <Zap size={18} />;
      case 'Activity': return <Activity size={18} />;
      case 'Cpu': return <Cpu size={18} />;
      case 'Compass': return <Compass size={18} />;
      case 'Palette': return <Palette size={18} />;
      case 'Boxes': return <Boxes size={18} />;
      case 'Network': return <Network size={18} />;
      case 'Sparkles': return <Sparkles size={18} />;
      case 'Eye': return <Eye size={18} />;
      case 'BookOpen': return <BookOpen size={18} />;
      default: return <Sparkles size={18} />;
    }
  };

  return (
    <section 
      id="skills" 
      className="relative min-h-[90vh] flex items-center justify-center py-24 px-4 sm:px-6 z-10"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono-code uppercase font-bold tracking-widest bg-[#16191D] border border-white/10 text-white mb-3 shadow-sm">
            <Sparkles size={12} style={{ color: themeConfig.accent }} />
            <span>THE ARSENAL &amp; CAPABILITIES</span>
          </div>

          <h2 className="font-display-bold text-4xl sm:text-6xl md:text-7xl uppercase tracking-tighter text-white font-black leading-[0.95] mb-3">
            Technical Mastery &amp; Craft
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 font-sans max-w-xl font-medium">
            A cohesive stack refined through 8+ years of production edge cases, distributed scaling, and obsessing over interaction physics.
          </p>

          {/* Interactive Category Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mt-8 p-1.5 rounded-2xl bg-[#13161A] border border-white/10 backdrop-blur-md shadow-lg">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    audio.playTick(900, 0.03);
                    setSelectedCategory(cat.id as typeof selectedCategory);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-mono-code font-bold uppercase tracking-wider transition-all ${
                    isSelected 
                      ? 'text-black font-black shadow-md' 
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                  style={{
                    backgroundColor: isSelected ? themeConfig.accent : undefined
                  }}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Animated Skills Grid / Constellation Assembly */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => {
              return (
                <motion.div
                  layout
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ 
                    duration: 0.5, 
                    delay: (index % 6) * 0.06,
                    ease: [0.16, 1, 0.3, 1] 
                  }}
                  onMouseEnter={() => {
                    audio.playTick(1000 + (skill.level * 2), 0.02);
                    setHoveredSkill(skill);
                  }}
                  onMouseLeave={() => setHoveredSkill(null)}
                  className="group relative p-5 rounded-2xl bg-[#16191D] hover:bg-[#1C2025] border border-white/10 hover:border-white/20 transition-all duration-300 shadow-md flex flex-col justify-between"
                >
                  {/* Top Bar: Icon + Years of experience badge */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div 
                        className="p-2.5 rounded-xl bg-black/40 border border-white/10 transition-colors group-hover:border-white/20"
                        style={{ color: themeConfig.accent }}
                      >
                        {renderIcon(skill.iconName)}
                      </div>
                      <span className="text-[11px] font-mono-code font-bold px-2 py-0.5 rounded-full bg-black/40 border border-white/10 text-zinc-300">
                        {skill.experienceYears}
                      </span>
                    </div>

                    {/* Skill Title */}
                    <h3 className="text-base font-bold text-white uppercase tracking-tight mb-1.5 transition-colors">
                      {skill.name}
                    </h3>

                    {/* Description */}
                    <p className="text-xs text-zinc-400 font-normal leading-relaxed mb-4">
                      {skill.description}
                    </p>
                  </div>

                  {/* Bottom: Proficiency Meter */}
                  <div className="pt-3 border-t border-white/10 flex flex-col gap-1.5">
                    <div className="flex justify-between text-[10px] font-mono-code uppercase tracking-wider text-zinc-400 font-bold">
                      <span>DEPTH INDEX</span>
                      <span className="text-white font-black">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-black/50 overflow-hidden border border-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: themeConfig.accent }}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

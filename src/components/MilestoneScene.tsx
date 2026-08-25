import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MilestoneItem, AccentTheme } from '../types';
import { THEME_CONFIGS } from '../utils/theme';
import { audio } from '../utils/audio';
import { 
  Building2, 
  MapPin, 
  Calendar, 
  ExternalLink, 
  Activity, 
  Sliders, 
  Cpu, 
  Layers, 
  CheckCircle2,
  Sparkles,
  RefreshCw,
  GitBranch,
  Eye
} from 'lucide-react';

interface MilestoneSceneProps {
  milestone: MilestoneItem;
  theme: AccentTheme;
  index: number;
}

export const MilestoneScene: React.FC<MilestoneSceneProps> = ({
  milestone,
  theme,
  index
}) => {
  const themeConfig = THEME_CONFIGS[theme];
  const [activeMetricHover, setActiveMetricHover] = useState<number | null>(null);

  // Live interactive state for the 3 distinct visual types
  const [telemetrySpeed, setTelemetrySpeed] = useState<'realtime' | 'turbo'>('realtime');
  const [activeCanvasNode, setActiveCanvasNode] = useState<string>('ai-model');
  const [selectedTokenRadius, setSelectedTokenRadius] = useState<number>(12);

  // Entrance variants depending on direction property
  const getMotionVariants = () => {
    switch (milestone.direction) {
      case 'left':
        return {
          hidden: { opacity: 0, x: -60, rotateY: 5 },
          visible: { 
            opacity: 1, 
            x: 0, 
            rotateY: 0,
            transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } 
          }
        };
      case 'right':
        return {
          hidden: { opacity: 0, x: 60, rotateY: -5 },
          visible: { 
            opacity: 1, 
            x: 0, 
            rotateY: 0,
            transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } 
          }
        };
      case 'scale':
      default:
        return {
          hidden: { opacity: 0, scale: 0.88, y: 40 },
          visible: { 
            opacity: 1, 
            scale: 1, 
            y: 0,
            transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } 
          }
        };
    }
  };

  // Render the bespoke interactive visual mockup
  const renderVisualMockup = () => {
    if (milestone.visualType === 'telemetry') {
      return (
        <div className="rounded-2xl bg-slate-950/90 border border-slate-800 shadow-2xl overflow-hidden flex flex-col h-full">
          {/* Top telemetry control header */}
          <div className="px-4 py-3 bg-slate-900/80 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: themeConfig.accent }} />
              <span className="text-xs font-mono-code font-semibold text-slate-300">VECTOR_GRAPH_ENGINE_V2</span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => {
                  audio.playTick(1000, 0.03);
                  setTelemetrySpeed(s => s === 'realtime' ? 'turbo' : 'realtime');
                }}
                className="px-2 py-0.5 rounded text-[11px] font-mono-code bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors flex items-center gap-1"
              >
                <Activity size={12} style={{ color: themeConfig.accent }} />
                <span>{telemetrySpeed === 'turbo' ? '120 FPS TURBO' : '60 FPS NORMAL'}</span>
              </button>
            </div>
          </div>

          {/* Interactive Telemetry Canvas Graph */}
          <div className="p-5 flex-1 flex flex-col justify-between">
            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="p-2.5 rounded-lg bg-slate-900/70 border border-slate-800/80">
                <div className="text-[10px] font-mono-code text-slate-500">INBOUND NODES</div>
                <div className="text-sm font-mono-code font-bold text-white">100,000 / sec</div>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-900/70 border border-slate-800/80">
                <div className="text-[10px] font-mono-code text-slate-500">FRAME LATENCY</div>
                <div className="text-sm font-mono-code font-bold text-emerald-400">14.2 ms</div>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-900/70 border border-slate-800/80">
                <div className="text-[10px] font-mono-code text-slate-500">MEM FOOTPRINT</div>
                <div className="text-sm font-mono-code font-bold" style={{ color: themeConfig.accent }}>38.4 MB</div>
              </div>
            </div>

            {/* Live SVG Telemetry waveform */}
            <div className="relative h-32 bg-slate-950 rounded-xl border border-slate-800/80 p-2 overflow-hidden flex items-end">
              <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#64748b_1px,transparent_1px),linear-gradient(to_bottom,#64748b_1px,transparent_1px)] bg-[size:12px_12px]" />
              
              <svg className="w-full h-full" viewBox="0 0 300 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id={`grad-${milestone.id}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={themeConfig.accent} stopOpacity="0.4" />
                    <stop offset="100%" stopColor={themeConfig.accent} stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,70 Q30,20 60,65 T120,40 T180,25 T240,55 T300,30 L300,100 L0,100 Z"
                  fill={`url(#grad-${milestone.id})`}
                />
                <path
                  d="M0,70 Q30,20 60,65 T120,40 T180,25 T240,55 T300,30"
                  fill="none"
                  stroke={themeConfig.accent}
                  strokeWidth="2.5"
                />
              </svg>

              <div className="absolute top-2 right-3 flex items-center gap-1.5 text-[10px] font-mono-code text-slate-400 bg-slate-900/90 px-2 py-0.5 rounded border border-slate-800">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                Live WebGL Shaders
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (milestone.visualType === 'workflow') {
      return (
        <div className="rounded-2xl bg-slate-950/90 border border-slate-800 shadow-2xl overflow-hidden flex flex-col h-full">
          {/* Header */}
          <div className="px-4 py-3 bg-slate-900/80 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GitBranch size={14} style={{ color: themeConfig.accent }} />
              <span className="text-xs font-mono-code font-semibold text-slate-300">CHRONOS_INFINITE_CANVAS</span>
            </div>
            <span className="text-[10px] font-mono-code text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
              Spatial Graph Node Engine
            </span>
          </div>

          {/* Interactive Node Graph Simulator */}
          <div className="p-4 flex-1 flex flex-col justify-center bg-slate-950 relative overflow-hidden">
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#475569_1px,transparent_1px)] bg-[size:14px_14px]" />

            <div className="relative z-10 flex flex-col gap-3">
              {/* Node 1 */}
              <div 
                onClick={() => {
                  audio.playTick(800, 0.03);
                  setActiveCanvasNode('prompt');
                }}
                className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                  activeCanvasNode === 'prompt' 
                    ? 'bg-slate-900 border-slate-600 shadow-lg' 
                    : 'bg-slate-950/80 border-slate-800/80 opacity-70 hover:opacity-100'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="h-6 w-6 rounded bg-slate-800 flex items-center justify-center text-xs text-slate-300 font-mono-code">1</div>
                  <div>
                    <div className="text-xs font-semibold text-slate-200">User Multimodal Intent</div>
                    <div className="text-[10px] text-slate-400">Streamed tokenized embeddings</div>
                  </div>
                </div>
                <div className="h-2 w-2 rounded-full" style={{ backgroundColor: themeConfig.accent }} />
              </div>

              {/* Connecting line */}
              <div className="h-4 w-0.5 bg-slate-700 mx-auto -my-1.5" />

              {/* Node 2 */}
              <div 
                onClick={() => {
                  audio.playTick(950, 0.03);
                  setActiveCanvasNode('ai-model');
                }}
                className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                  activeCanvasNode === 'ai-model' 
                    ? 'bg-slate-900 border-slate-600 shadow-lg' 
                    : 'bg-slate-950/80 border-slate-800/80 opacity-70 hover:opacity-100'
                }`}
                style={{
                  borderColor: activeCanvasNode === 'ai-model' ? themeConfig.accent : undefined
                }}
              >
                <div className="flex items-center gap-2.5">
                  <div className="h-6 w-6 rounded bg-slate-800 flex items-center justify-center text-xs font-mono-code" style={{ color: themeConfig.accent }}>2</div>
                  <div>
                    <div className="text-xs font-semibold text-slate-200">Neural Spatial Graph Compiler</div>
                    <div className="text-[10px] text-slate-400">Parallel non-blocking tree generation</div>
                  </div>
                </div>
                <Sparkles size={14} style={{ color: themeConfig.accent }} />
              </div>

              {/* Connecting line */}
              <div className="h-4 w-0.5 bg-slate-700 mx-auto -my-1.5" />

              {/* Node 3 */}
              <div 
                onClick={() => {
                  audio.playTick(1100, 0.03);
                  setActiveCanvasNode('render');
                }}
                className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                  activeCanvasNode === 'render' 
                    ? 'bg-slate-900 border-slate-600 shadow-lg' 
                    : 'bg-slate-950/80 border-slate-800/80 opacity-70 hover:opacity-100'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="h-6 w-6 rounded bg-slate-800 flex items-center justify-center text-xs text-slate-300 font-mono-code">3</div>
                  <div>
                    <div className="text-xs font-semibold text-slate-200">Gesture Physics Viewport</div>
                    <div className="text-[10px] text-slate-400">60 FPS pan/zoom spring physics</div>
                  </div>
                </div>
                <CheckCircle2 size={14} className="text-emerald-400" />
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Default: 'tokens' (Apex Cloud Design Systems)
    return (
      <div className="rounded-2xl bg-slate-950/90 border border-slate-800 shadow-2xl overflow-hidden flex flex-col h-full">
        {/* Header */}
        <div className="px-4 py-3 bg-slate-900/80 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers size={14} style={{ color: themeConfig.accent }} />
            <span className="text-xs font-mono-code font-semibold text-slate-300">APEX_TOKEN_COMPILER_V4</span>
          </div>
          <span className="text-[10px] font-mono-code text-emerald-400 bg-emerald-950/40 border border-emerald-800/60 px-2 py-0.5 rounded">
            WCAG 2.2 AAA Validated
          </span>
        </div>

        {/* Live Token Morphing Sandbox */}
        <div className="p-5 flex-1 flex flex-col justify-between bg-slate-950">
          <div>
            <div className="text-xs font-semibold text-slate-300 mb-3 flex items-center justify-between">
              <span>Interactive Token Sandbox:</span>
              <span className="text-[11px] font-mono-code text-slate-500">radius: {selectedTokenRadius}px</span>
            </div>

            {/* Slider to interactively test design tokens */}
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[10px] font-mono-code text-slate-500">Sharp (0px)</span>
              <input
                type="range"
                min="0"
                max="24"
                value={selectedTokenRadius}
                onChange={(e) => {
                  audio.playTick(600 + Number(e.target.value) * 20, 0.02);
                  setSelectedTokenRadius(Number(e.target.value));
                }}
                className="flex-1 accent-amber-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
              <span className="text-[10px] font-mono-code text-slate-500">Pill (24px)</span>
            </div>

            {/* Dynamic Card rendering with selected tokens */}
            <div 
              className="p-4 bg-slate-900 border border-slate-700/80 transition-all duration-200 shadow-md"
              style={{ borderRadius: `${selectedTokenRadius}px` }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-white">Cloud Instance: cluster-alpha-09</span>
                <span className="text-[10px] font-mono-code text-emerald-400">99.999% Uptime</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed mb-3">
                Token schema dynamically compiled to CSS variables, iOS Swift tokens, and Android XML.
              </p>
              <div className="flex items-center gap-2">
                <button 
                  className="px-3 py-1 text-xs font-semibold text-slate-950 transition-all"
                  style={{ 
                    borderRadius: `${Math.max(4, selectedTokenRadius - 4)}px`,
                    backgroundColor: themeConfig.accent
                  }}
                >
                  Deploy Codemod
                </button>
                <button 
                  className="px-3 py-1 text-xs font-medium text-slate-300 bg-slate-800 border border-slate-700 transition-all"
                  style={{ borderRadius: `${Math.max(4, selectedTokenRadius - 4)}px` }}
                >
                  Inspect AST
                </button>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono-code text-slate-500">
            <span>Surfaces: 42 Micro-frontends</span>
            <span className="text-slate-400 font-semibold">Zero Runtime Drift</span>
          </div>
        </div>
      </div>
    );
  };

  const variants = getMotionVariants();

  return (
    <section 
      id={milestone.id} 
      className="relative min-h-[90vh] flex items-center justify-center py-24 px-4 sm:px-6 z-10"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Milestone Card Container with physics-based entrance motion */}
        <motion.div
          variants={variants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative rounded-3xl bg-[#16191D]/90 border border-white/10 p-6 sm:p-10 backdrop-blur-md shadow-2xl overflow-hidden"
        >
          {/* Subtle Accent Glow in Corner */}
          <div 
            className="absolute -top-24 -right-24 w-64 h-64 rounded-full opacity-10 blur-3xl pointer-events-none"
            style={{ backgroundColor: themeConfig.accent }}
          />

          {/* Top Bar: Chapter Number + Timeframe + Role & Company */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-white/10">
            <div className="flex items-center gap-5">
              <span 
                className="font-display-bold text-4xl sm:text-6xl font-black tracking-tighter"
                style={{ color: themeConfig.accent }}
              >
                {milestone.chapterNumber}
              </span>
              <div>
                <h3 className="font-heading-bold text-2xl sm:text-4xl text-white uppercase tracking-tight leading-tight">
                  {milestone.role}
                </h3>
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400 font-medium mt-1">
                  <span className="text-zinc-200 font-bold flex items-center gap-1.5 uppercase tracking-wide">
                    <Building2 size={13} className="text-zinc-400" />
                    {milestone.company}
                  </span>
                  <span className="text-zinc-600">•</span>
                  <span className="flex items-center gap-1 font-mono-code">
                    <MapPin size={13} className="text-zinc-500" />
                    {milestone.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Timeframe Tag */}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/40 border border-white/10 text-xs font-mono-code font-bold text-white w-fit shadow-sm">
              <Calendar size={13} style={{ color: themeConfig.accent }} />
              <span>{milestone.year}</span>
            </div>
          </div>

          {/* Main Grid: Narrative Story Column vs Interactive Visual Column */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Story Prose (7 Cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                {/* Tagline */}
                <h4 className="font-heading-bold text-lg sm:text-xl font-extrabold uppercase tracking-tight text-white mb-4" style={{ color: themeConfig.accent }}>
                  {milestone.tagline}
                </h4>

                {/* Narrative Paragraph */}
                <p className="text-base text-zinc-300 leading-relaxed font-normal mb-6">
                  {milestone.story}
                </p>

                {/* Architectural Takeaway Quote Box */}
                <div className="p-4 rounded-xl bg-[#13161A] border border-white/10 mb-6 shadow-inner">
                  <div className="text-[10px] font-mono-code uppercase tracking-widest text-zinc-400 font-bold mb-1">
                    ARCHITECTURAL PRINCIPLE
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-200 italic font-medium leading-relaxed">
                    &ldquo;{milestone.takeaway}&rdquo;
                  </p>
                </div>
              </div>

              {/* Skills Used (Animated Tag Pills) */}
              <div>
                <div className="text-[11px] font-mono-code text-zinc-400 uppercase tracking-widest font-bold mb-2.5">
                  Core Technologies &amp; Methodologies
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {milestone.skills.map((skill, sIdx) => (
                    <motion.span
                      key={sIdx}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: sIdx * 0.05 }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-3 py-1 rounded-lg text-xs font-mono-code font-bold bg-[#13161A] border border-white/10 text-zinc-200 hover:border-white/25 transition-all cursor-default shadow-sm"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>

                {/* Quantitative Impact Metric Badges */}
                <div className="grid grid-cols-3 gap-2">
                  {milestone.metrics.map((m, mIdx) => (
                    <div
                      key={mIdx}
                      onMouseEnter={() => {
                        audio.playTick(1100, 0.02);
                        setActiveMetricHover(mIdx);
                      }}
                      onMouseLeave={() => setActiveMetricHover(null)}
                      className="p-3.5 rounded-xl bg-[#13161A] border border-white/10 hover:border-white/20 transition-all text-left shadow-sm"
                    >
                      <div className="text-base sm:text-lg font-mono-code font-black text-white mb-0.5" style={{ color: activeMetricHover === mIdx ? themeConfig.accent : undefined }}>
                        {m.value}
                      </div>
                      <div className="text-[10px] text-zinc-400 font-bold uppercase tracking-tight leading-tight">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Mockup Visual (5 Cols) */}
            <div className="lg:col-span-5 min-h-[340px]">
              {renderVisualMockup()}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

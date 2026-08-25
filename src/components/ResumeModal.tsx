import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PERSONAL_INFO, ORIGIN_DATA, MILESTONES, SKILLS_DATA } from '../data/storyData';
import { AccentTheme } from '../types';
import { THEME_CONFIGS } from '../utils/theme';
import { audio } from '../utils/audio';
import { 
  X, 
  Printer, 
  Download, 
  ExternalLink, 
  Mail, 
  MapPin, 
  Globe, 
  CheckCircle2,
  FileText
} from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: AccentTheme;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  theme
}) => {
  const themeConfig = THEME_CONFIGS[theme];

  if (!isOpen) return null;

  const handlePrint = () => {
    audio.playTick(900, 0.04);
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md no-print"
        />

        {/* Resume Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl bg-[#16191D] border border-white/10 rounded-3xl shadow-2xl overflow-hidden z-10 my-8 max-h-[90vh] flex flex-col"
        >
          {/* Modal Actions Bar (hidden in print) */}
          <div className="px-6 py-4 bg-[#13161A] border-b border-white/10 flex items-center justify-between no-print shrink-0">
            <div className="flex items-center gap-2">
              <FileText size={18} style={{ color: themeConfig.accent }} />
              <span className="text-xs font-mono-code font-bold uppercase tracking-wider text-white">
                CURRICULUM VITAE • FORMATTED DOCUMENT
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono-code font-bold uppercase tracking-wider bg-[#16191D] hover:bg-[#1C2025] text-white border border-white/10 transition-colors shadow-sm"
                title="Print or Save as PDF via browser"
              >
                <Printer size={14} />
                <span>Print / Save PDF</span>
              </button>

              <button
                onClick={() => {
                  audio.playTick(600, 0.03);
                  onClose();
                }}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Printable Document Paper Content */}
          <div className="p-6 sm:p-10 overflow-y-auto bg-[#0F1113] text-zinc-200 print:bg-white print:text-black">
            {/* Header */}
            <div className="border-b border-white/10 print:border-black pb-6 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h1 className="font-display-bold text-3xl sm:text-5xl uppercase tracking-tight text-white print:text-black font-black mb-1">
                  {PERSONAL_INFO.name}
                </h1>
                <p className="text-sm font-heading-bold uppercase tracking-wider font-extrabold print:text-black" style={{ color: themeConfig.accent }}>
                  {PERSONAL_INFO.role}
                </p>
                <p className="text-xs text-zinc-400 print:text-gray-700 mt-2 max-w-xl font-normal leading-relaxed">
                  {PERSONAL_INFO.bio}
                </p>
              </div>

              {/* Coordinates */}
              <div className="text-xs font-mono-code text-zinc-400 print:text-gray-800 flex flex-col gap-1 text-left sm:text-right shrink-0">
                <span className="flex items-center gap-1.5 sm:justify-end">
                  <MapPin size={12} /> {PERSONAL_INFO.location}
                </span>
                <span className="flex items-center gap-1.5 sm:justify-end">
                  <Mail size={12} /> {PERSONAL_INFO.email}
                </span>
                <span className="flex items-center gap-1.5 sm:justify-end">
                  <Globe size={12} /> alexrivera.dev
                </span>
              </div>
            </div>

            {/* Experience Section */}
            <div className="mb-8">
              <h2 className="text-xs font-mono-code uppercase font-bold text-slate-400 print:text-gray-800 tracking-wider mb-4 border-b border-slate-800/80 pb-1">
                Professional Experience &amp; Impact
              </h2>

              <div className="flex flex-col gap-6">
                {MILESTONES.map((m) => (
                  <div key={m.id} className="print-break-inside-avoid">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-sm font-bold text-white print:text-black">{m.role}</span>
                        <span className="text-xs text-slate-400 print:text-gray-700">@ {m.company}</span>
                      </div>
                      <span className="text-xs font-mono-code text-slate-400 print:text-gray-600">{m.year}</span>
                    </div>
                    <p className="text-xs text-slate-300 print:text-gray-800 leading-relaxed mb-2 font-light">
                      {m.story}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {m.skills.map((s, idx) => (
                        <span key={idx} className="text-[10px] font-mono-code px-2 py-0.5 rounded bg-slate-900 print:bg-gray-100 text-slate-400 print:text-gray-800 border border-slate-800 print:border-gray-300">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Academic Inception */}
            <div className="mb-8 print-break-inside-avoid">
              <h2 className="text-xs font-mono-code uppercase font-bold text-slate-400 print:text-gray-800 tracking-wider mb-3 border-b border-slate-800/80 pb-1">
                Education
              </h2>
              <div className="flex items-baseline justify-between">
                <div>
                  <div className="text-sm font-bold text-white print:text-black">
                    University of California, Berkeley
                  </div>
                  <div className="text-xs text-slate-400 print:text-gray-700">
                    B.S. in Computer Science &amp; Human-Computer Interaction
                  </div>
                </div>
                <div className="text-xs font-mono-code text-slate-400 print:text-gray-600">
                  2014 — 2018
                </div>
              </div>
            </div>

            {/* Core Competencies Summary */}
            <div className="print-break-inside-avoid">
              <h2 className="text-xs font-mono-code uppercase font-bold text-slate-400 print:text-gray-800 tracking-wider mb-3 border-b border-slate-800/80 pb-1">
                Core Competencies &amp; Toolkit
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {SKILLS_DATA.filter(s => s.featured).map((skill, idx) => (
                  <div key={idx} className="p-2 rounded bg-slate-900 print:bg-gray-100 border border-slate-800 print:border-gray-200">
                    <div className="text-xs font-semibold text-white print:text-black">{skill.name}</div>
                    <div className="text-[10px] font-mono-code text-slate-400 print:text-gray-600">{skill.experienceYears}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

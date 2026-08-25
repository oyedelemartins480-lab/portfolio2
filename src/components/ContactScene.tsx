import React, { useState } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../data/storyData';
import { AccentTheme } from '../types';
import { THEME_CONFIGS } from '../utils/theme';
import { audio } from '../utils/audio';
import { 
  Mail, 
  Copy, 
  Check, 
  Download, 
  FileText, 
  Send, 
  Github, 
  Linkedin, 
  Twitter, 
  RotateCcw,
  Sparkles,
  ArrowUpRight,
  Heart
} from 'lucide-react';

interface ContactSceneProps {
  theme: AccentTheme;
  onOpenResumeModal: () => void;
  onRestartStory: () => void;
}

export const ContactScene: React.FC<ContactSceneProps> = ({
  theme,
  onOpenResumeModal,
  onRestartStory
}) => {
  const themeConfig = THEME_CONFIGS[theme];
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    audio.playChime(800, 'sine', 0.2);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleDownloadResume = () => {
    audio.playChime(600, 'triangle', 0.3);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.85 },
      colors: [themeConfig.accent, '#ffffff', '#94a3b8']
    });
    onOpenResumeModal();
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    audio.playChime(900, 'sine', 0.4);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
      colors: [themeConfig.accent, '#38bdf8', '#10b981']
    });
    setFormSubmitted(true);
  };

  return (
    <section 
      id="epilogue" 
      className="relative min-h-screen flex flex-col justify-between py-24 px-4 sm:px-6 z-10"
    >
      <div className="max-w-5xl mx-auto w-full flex-1 flex flex-col justify-center">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono-code uppercase font-bold tracking-widest bg-[#16191D] border border-white/10 text-white mb-3 shadow-sm">
            <Sparkles size={12} style={{ color: themeConfig.accent }} />
            <span>EPILOGUE • LET&apos;S BUILD TOGETHER</span>
          </div>

          <h2 className="font-display-bold text-4xl sm:text-6xl md:text-7xl uppercase tracking-tighter text-white font-black leading-[0.95] mb-4">
            Connect the Next Chapter
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 font-sans max-w-xl font-medium">
            Whether you&apos;re architecting a zero-latency spatial product, establishing a world-class design system, or seeking advisory.
          </p>
        </motion.div>

        {/* Contact & Action Hub Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          {/* Left Column: Direct Coordinates & Resume Download (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 rounded-3xl bg-[#16191D] border border-white/10 backdrop-blur-md shadow-2xl"
          >
            <div>
              <h3 className="font-heading-bold text-xl uppercase tracking-tight text-white mb-2 font-extrabold">
                Direct Coordinates
              </h3>
              <p className="text-xs text-zinc-400 mb-6 font-normal leading-relaxed">
                Reach out directly via email or inspect the full formal curriculum vitae.
              </p>

              {/* Email Copy Card */}
              <div className="p-4 rounded-2xl bg-[#13161A] border border-white/10 mb-6 flex flex-col gap-3 shadow-inner">
                <div className="text-[11px] font-mono-code text-zinc-400 uppercase font-bold">Primary Inbox</div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm font-mono-code text-zinc-200 font-bold truncate select-all">
                    {PERSONAL_INFO.email}
                  </span>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg bg-black/40 hover:bg-black/60 text-zinc-200 border border-white/10 transition-all flex items-center gap-1 text-xs font-bold shrink-0"
                    title="Copy email to clipboard"
                  >
                    {copiedEmail ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                    <span className="hidden sm:inline">{copiedEmail ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              {/* Download / View Resume CTA */}
              <div className="flex flex-col gap-3">
                <button
                  onClick={handleDownloadResume}
                  className="w-full flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-2xl font-bold uppercase tracking-wider text-xs sm:text-sm text-black transition-all shadow-xl hover:scale-[1.02] cursor-pointer"
                  style={{ 
                    backgroundColor: themeConfig.accent,
                    boxShadow: `0 0 20px -3px ${themeConfig.accentGlow}`
                  }}
                >
                  <Download size={16} />
                  <span>Download Full Resume (PDF)</span>
                </button>

                <button
                  onClick={() => {
                    audio.playTick(900, 0.03);
                    onOpenResumeModal();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-mono-code font-bold uppercase tracking-wider text-zinc-300 bg-[#13161A] border border-white/10 hover:border-white/20 transition-colors"
                >
                  <FileText size={14} className="text-zinc-400" />
                  <span>View Print-Ready 1-Page Layout</span>
                </button>
              </div>
            </div>

            {/* Social Coordinates */}
            <div className="pt-6 mt-6 border-t border-white/10">
              <div className="text-[11px] font-mono-code text-zinc-400 font-bold uppercase tracking-wider mb-3">Network &amp; Profiles</div>
              <div className="flex items-center gap-2">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-[#13161A] border border-white/10 text-zinc-400 hover:text-white hover:border-white/20 transition-all"
                  title="GitHub Profile"
                >
                  <Github size={16} />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-[#13161A] border border-white/10 text-zinc-400 hover:text-white hover:border-white/20 transition-all"
                  title="LinkedIn Profile"
                >
                  <Linkedin size={16} />
                </a>
                <a
                  href={PERSONAL_INFO.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-[#13161A] border border-white/10 text-zinc-400 hover:text-white hover:border-white/20 transition-all"
                  title="Twitter / X Profile"
                >
                  <Twitter size={16} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Direct Message Form (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-[#16191D] border border-white/10 backdrop-blur-md shadow-2xl flex flex-col justify-between"
          >
            <div>
              <h3 className="font-heading-bold text-xl uppercase tracking-tight text-white mb-2 font-extrabold">
                Send a Dispatch
              </h3>
              <p className="text-xs text-zinc-400 mb-6 font-normal leading-relaxed">
                Have an inquiry or project proposal? Send a note directly to my inbox queue.
              </p>

              {formSubmitted ? (
                <div className="p-8 rounded-2xl bg-slate-950/80 border border-slate-800 text-center flex flex-col items-center justify-center my-6">
                  <div 
                    className="h-12 w-12 rounded-full flex items-center justify-center mb-3 shadow-lg"
                    style={{ backgroundColor: themeConfig.accentBg, color: themeConfig.accent }}
                  >
                    <Check size={24} />
                  </div>
                  <h4 className="text-base font-semibold text-white mb-1">Message Transmitted</h4>
                  <p className="text-xs text-slate-400 max-w-sm mb-4">
                    Thank you! Your dispatch has been received. I typically respond within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({ name: '', email: '', message: '' });
                    }}
                    className="px-4 py-1.5 rounded-lg text-xs font-mono-code bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800 transition-colors"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono-code text-slate-400 mb-1.5 uppercase">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Elena Vance"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-950/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-600 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono-code text-slate-400 mb-1.5 uppercase">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="elena@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-950/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-600 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono-code text-slate-400 mb-1.5 uppercase">
                      Message / Project Scope
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tell me about what you are building or the challenges you are facing..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-950/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-600 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-medium text-xs font-mono-code text-slate-200 bg-slate-950 border border-slate-700/80 hover:border-slate-500 hover:text-white transition-all shadow-md mt-1"
                  >
                    <Send size={13} style={{ color: themeConfig.accent }} />
                    <span>TRANSMIT DISPATCH</span>
                  </button>
                </form>
              )}
            </div>

            <div className="text-[11px] font-mono-code text-slate-500 mt-4 flex items-center justify-between">
              <span>Encrypted transmission</span>
              <span>San Francisco, CA</span>
            </div>
          </motion.div>
        </div>

        {/* Satisfying Epilogue Closing Animation (Narrative Thread Settles into Infinity) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center pt-10 border-t border-slate-800/80"
        >
          {/* Luminous Core Orb where the vertical thread resolves */}
          <div className="relative mb-6">
            <div 
              className="h-10 w-10 rounded-full border border-dashed animate-spin flex items-center justify-center"
              style={{ 
                borderColor: themeConfig.accentBorder,
                animationDuration: '16s' 
              }}
            >
              <div 
                className="h-3 w-3 rounded-full shadow-lg"
                style={{ backgroundColor: themeConfig.accent, boxShadow: `0 0 16px ${themeConfig.accent}` }}
              />
            </div>
          </div>

          <p className="font-serif-editorial text-xl sm:text-2xl text-slate-300 italic mb-4">
            &ldquo;Every interface is a conversation between human cognition and silicon logic.&rdquo;
          </p>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                audio.playTick(700, 0.04);
                onRestartStory();
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs font-mono-code transition-all hover:scale-105"
            >
              <RotateCcw size={13} style={{ color: themeConfig.accent }} />
              <span>Restart the Chronicle</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="pt-16 pb-6 text-center text-xs font-mono-code text-slate-500 flex flex-col sm:flex-row items-center justify-between max-w-5xl mx-auto w-full gap-2 border-t border-slate-900">
        <div>
          © {new Date().getFullYear()} {PERSONAL_INFO.name} • All rights reserved.
        </div>
        <div className="flex items-center gap-1 text-slate-400">
          Crafted with React, Tailwind &amp; Motion
        </div>
      </footer>
    </section>
  );
};

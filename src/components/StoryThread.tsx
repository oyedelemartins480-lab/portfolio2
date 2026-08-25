import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { AccentTheme } from '../types';
import { THEME_CONFIGS } from '../utils/theme';

interface StoryThreadProps {
  theme: AccentTheme;
}

export const StoryThread: React.FC<StoryThreadProps> = ({ theme }) => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const activeColor = THEME_CONFIGS[theme].accent;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Subtle ambient particle starfield/dust connected to scroll
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    interface Particle {
      x: number;
      y: number;
      size: number;
      speedY: number;
      opacity: number;
      pulseSpeed: number;
    }

    const count = Math.min(40, Math.floor(window.innerWidth / 35));
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.5 + 0.5,
      speedY: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.4 + 0.1,
      pulseSpeed: Math.random() * 0.02 + 0.005
    }));

    let t = 0;
    const render = () => {
      t += 0.01;
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.y += p.speedY;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        const currentOpacity = p.opacity + Math.sin(t * 10 * p.pulseSpeed) * 0.15;
        ctx.fillStyle = `rgba(148, 163, 184, ${Math.max(0.05, currentOpacity)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Vertical line path scale
  const scaleY = useTransform(smoothProgress, [0, 1], [0, 1]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Background ambient canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-40" />

      {/* Ambient radial glows */}
      <div 
        className="absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full opacity-20 blur-[130px] transition-colors duration-1000"
        style={{ background: `radial-gradient(circle, ${activeColor} 0%, transparent 70%)` }}
      />
      <div 
        className="absolute top-1/2 -right-40 h-[500px] w-[500px] rounded-full opacity-10 blur-[140px] transition-colors duration-1000"
        style={{ background: `radial-gradient(circle, ${activeColor} 0%, transparent 70%)` }}
      />
      <div 
        className="absolute bottom-20 -left-40 h-[600px] w-[600px] rounded-full opacity-10 blur-[140px] transition-colors duration-1000"
        style={{ background: `radial-gradient(circle, ${activeColor} 0%, transparent 70%)` }}
      />

      {/* Grid texture overlay for subtle editorial structure */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)`,
          backgroundSize: '48px 48px'
        }}
      />

      {/* Central narrative continuous SVG thread */}
      <div className="hidden lg:block absolute left-8 xl:left-1/2 -translate-x-1/2 top-0 bottom-0 w-px">
        {/* Track base */}
        <div className="absolute inset-y-0 w-px bg-slate-800/40" />

        {/* Glowing active scroll thread */}
        <motion.div 
          className="absolute top-0 w-px origin-top transition-colors duration-500"
          style={{
            height: '100%',
            scaleY: scaleY,
            background: `linear-gradient(to bottom, transparent 0%, ${activeColor} 40%, ${activeColor} 100%)`,
            boxShadow: `0 0 12px ${activeColor}`
          }}
        />

        {/* Luminous beacon at current scroll progress */}
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 h-3 w-3 rounded-full transition-colors duration-500"
          style={{
            top: useTransform(smoothProgress, [0, 1], ['0%', '100%']),
            backgroundColor: activeColor,
            boxShadow: `0 0 16px 4px ${activeColor}`
          }}
        >
          <div className="absolute -inset-1 rounded-full animate-ping opacity-60" style={{ backgroundColor: activeColor }} />
        </motion.div>
      </div>
    </div>
  );
};

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MessageSquare, Terminal, Cloud, BrainCircuit, Cpu } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export const TypingEffect: React.FC<{ phrases: string[] }> = ({ phrases }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: any;
    const phrase = phrases[currentIdx];
    // typing speed, deleting speed
    const delta = isDeleting ? 40 : 80;

    if (!isDeleting && text === phrase) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setCurrentIdx((prev) => (prev + 1) % phrases.length);
    } else {
      timer = setTimeout(() => {
        setText(
          isDeleting
            ? phrase.substring(0, text.length - 1)
            : phrase.substring(0, text.length + 1)
        );
      }, delta);
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, currentIdx, phrases]);

  return (
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 font-semibold font-mono">
      {text}
      <span className="text-blue-500 animate-pulse font-light ml-0.5">_</span>
    </span>
  );
};

export const Hero: React.FC<{ onNavClick: (id: string) => void }> = ({ onNavClick }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Background Interactive Node Particle Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
    }> = [];

    // Initialize networking node particles
    const particleCount = Math.min(45, Math.floor((width * height) / 25000));
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle tech grids
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.25)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw particle lines (networking node concept)
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];

        // Update positions
        p1.x += p1.vx;
        p1.y += p1.vy;

        // Bounce borders
        if (p1.x < 0 || p1.x > width) p1.vx *= -1;
        if (p1.y < 0 || p1.y > height) p1.vy *= -1;

        ctx.fillStyle = 'rgba(59, 130, 246, 0.4)';
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);

          if (dist < 120) {
            const alpha = (1 - dist / 120) * 0.15;
            ctx.strokeStyle = `rgba(147, 51, 234, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const phrases = [
    "Cloud Computing Student",
    "University of Zimbabwe",
    "Python AI Developer",
    "Web Application Engineer",
    "Linux System Administrator"
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background canvas for modern particle network */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />

      {/* Radial glowing spots */}
      <div className="absolute top-1/4 left-1/4 w-[35rem] h-[35rem] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[35rem] h-[35rem] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="space-y-6 max-w-4xl mx-auto"
        >
          {/* Welcome Tag */}
          <div className="inline-flex items-center space-x-2 pill-badge">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span className="text-[11px] font-mono font-semibold tracking-wider text-blue-300 uppercase">
              Ready for Opportunities
            </span>
          </div>

          {/* Full Name display */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-sans font-extrabold tracking-tight text-white leading-tight">
              {PERSONAL_INFO.fullName}
            </h1>
            
            {/* Dynamic typed title */}
            <div className="text-xl sm:text-3xl font-mono text-slate-300 h-10 flex items-center justify-center">
              <TypingEffect phrases={phrases} />
            </div>
          </div>

          {/* Tagline */}
          <p className="text-md sm:text-lg text-slate-300/80 max-w-2xl mx-auto leading-relaxed font-light">
            {PERSONAL_INFO.tagline}
          </p>

          {/* Quick Capability Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <div className="flex items-center space-x-1.5 pill-badge">
              <Cloud size={12} className="text-blue-400" />
              <span>Cloud Computing</span>
            </div>
            <div className="flex items-center space-x-1.5 pill-badge">
              <BrainCircuit size={12} className="text-purple-400" />
              <span>Python & AI</span>
            </div>
            <div className="flex items-center space-x-1.5 pill-badge">
              <Terminal size={12} className="text-indigo-400" />
              <span>Linux SysAdmin</span>
            </div>
            <div className="flex items-center space-x-1.5 pill-badge">
              <Cpu size={12} className="text-emerald-400" />
              <span>Web Development</span>
            </div>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
            <button
              onClick={() => onNavClick('projects')}
              className="w-full sm:w-auto cta-btn font-mono shadow-lg hover:shadow-blue-500/25 transition-all duration-200 hover:-translate-y-0.5 group"
            >
              <span>View Projects</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => onNavClick('contact')}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 px-6 py-3 text-sm font-mono font-bold text-slate-200 bg-white/5 border border-white/10 backdrop-blur-md rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10 hover:border-white/20"
            >
              <MessageSquare size={16} />
              <span>Contact Me</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Decorative glass CLI shell mockup at bottom */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex items-center justify-between w-96 glass-panel px-4 py-2 text-[10px] font-mono text-slate-300/80 shadow-xl">
        <div className="flex items-center space-x-2">
          <Terminal size={12} className="text-blue-400 animate-pulse" />
          <span>system_status: OK</span>
        </div>
        <div className="flex items-center space-x-3">
          <span>PORT: 3000 (HTTPS)</span>
          <span className="text-emerald-400 font-semibold">● STABLE</span>
        </div>
      </div>
    </section>
  );
};

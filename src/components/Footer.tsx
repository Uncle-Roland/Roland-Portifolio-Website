import React from 'react';
import { PERSONAL_INFO } from '../data';
import { Cpu, Terminal, ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavClick: (id: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavClick }) => {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    onNavClick('hero');
  };

  return (
    <footer className="bg-black/40 backdrop-blur-md border-t border-white/10 py-12 relative overflow-hidden">
      {/* Subtle bottom grid background */}
      <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10">
          
          {/* Brand/logo details */}
          <div className="flex items-center space-x-3 text-center md:text-left">
            <div className="p-2.5 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl shadow-lg">
              <Cpu className="text-white" size={16} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white font-mono leading-none">{PERSONAL_INFO.fullName}</h4>
              <p className="text-[10px] text-slate-400 font-mono mt-1 uppercase tracking-wider">Cloud Solutions & AI Enthusiast</p>
            </div>
          </div>

          {/* Quick Shortcuts */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400">
            <button onClick={() => onNavClick('about')} className="hover:text-white transition cursor-pointer">About</button>
            <button onClick={() => onNavClick('skills')} className="hover:text-white transition cursor-pointer">Skills</button>
            <button onClick={() => onNavClick('it-playground')} className="hover:text-white transition cursor-pointer">Playground</button>
            <button onClick={() => onNavClick('projects')} className="hover:text-white transition cursor-pointer">Projects</button>
            <button onClick={() => onNavClick('contact')} className="hover:text-white transition cursor-pointer">Contact</button>
          </div>

          {/* Back to top bullet */}
          <button
            onClick={handleBackToTop}
            className="flex items-center justify-center p-2.5 bg-white/5 border border-white/10 text-slate-300 hover:text-white rounded-xl transition shadow group cursor-pointer"
            title="Return to top"
          >
            <ArrowUp size={16} className="group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Lower footer note */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-[11px] font-mono text-slate-400 text-center sm:text-left">
          <div>
            &copy; {currentYear} Roland Takudzwa Chitagu. All rights reserved.
          </div>
          <div className="flex items-center space-x-3 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg text-[10px] text-slate-300">
            <Terminal size={12} className="text-blue-400 animate-pulse" />
            <span>ENCRYPTED SOCKET | HTTPS v1.3</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

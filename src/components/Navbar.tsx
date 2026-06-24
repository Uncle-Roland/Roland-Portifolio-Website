import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Terminal, Cpu } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface NavbarProps {
  activeSection: string;
  onNavClick: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Playground', id: 'it-playground' },
    { label: 'Education', id: 'education' },
    { label: 'Experience', id: 'experience' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' },
  ];

  const handleItemClick = (id: string) => {
    onNavClick(id);
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/30 border-b border-white/10 backdrop-blur-md py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            onClick={() => handleItemClick('hero')}
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="relative p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl overflow-hidden shadow-lg group-hover:scale-105 transition-all duration-200">
              <div className="absolute inset-[1px] bg-slate-950 rounded-[10px] z-0"></div>
              <Cpu className="text-blue-400 relative z-10 group-hover:text-purple-400 transition-colors" size={18} />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-mono font-bold tracking-tight text-white leading-tight">
                {PERSONAL_INFO.fullName.split(' ').slice(0, 2).join(' ')}
              </span>
              <span className="text-[10px] font-mono text-blue-400 font-semibold tracking-wider uppercase">
                IT SPECIALIST
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1.5 bg-white/5 p-1.5 rounded-full border border-white/10 backdrop-blur-md">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className={`relative px-4 py-1.5 text-xs font-mono font-medium rounded-full transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'text-white bg-white/10 border border-white/20'
                      : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeGlow"
                      className="absolute -inset-px rounded-full border border-blue-500/40 shadow-[0_0_8px_rgba(59,130,246,0.3)] pointer-events-none"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Desktop Call To Action */}
          <div className="hidden lg:block">
            <button
              onClick={() => handleItemClick('contact')}
              className="px-4 py-2 text-xs font-mono font-bold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90 rounded-xl transition duration-200 border border-blue-400/20 cursor-pointer"
            >
              Contact Me
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-black/80 backdrop-blur-md border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleItemClick(item.id)}
                    className={`flex items-center w-full px-4 py-3 rounded-xl text-sm font-mono font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'text-white bg-white/10 border border-white/20 pl-6'
                        : 'text-slate-300 hover:text-white hover:bg-white/5 pl-4 border border-transparent'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full mr-3 transition-transform ${isActive ? 'bg-blue-500 scale-110' : 'bg-transparent'}`}></span>
                    {item.label}
                  </button>
                );
              })}
              <div className="pt-4 px-4">
                <button
                  onClick={() => handleItemClick('contact')}
                  className="w-full py-3 text-center text-sm font-mono font-bold text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl cursor-pointer"
                >
                  Contact Me
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

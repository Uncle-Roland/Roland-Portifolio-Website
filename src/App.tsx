import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { ItPlayground } from './components/ItPlayground';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);

  // Offset dynamic smooth scroll click handler
  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 76; // height of sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // ScrollSpy observer to highlight correct navigation item
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'it-playground', 'education', 'experience', 'projects', 'contact'];
      const scrollPos = window.scrollY + 180; // trigger offset pointer

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate scroll progress percentage
  useEffect(() => {
    const handleScrollProgress = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScrollProgress);
    // Initial check in case they loaded with an existing scroll position
    handleScrollProgress();

    return () => window.removeEventListener('scroll', handleScrollProgress);
  }, []);

  return (
    <div className="min-h-screen text-slate-100 selection:bg-blue-600/30 selection:text-blue-300 font-sans antialiased overflow-x-hidden">
      {/* Top scroll progress indicator */}
      <div 
        id="scroll-progress-bar"
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 z-[100] transition-all duration-75 ease-out shadow-[0_0_8px_rgba(59,130,246,0.5)]"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Dynamic Background Cyber Mesh Accent */}
      <div className="mesh-bg"></div>

      <div className="relative z-10">
        {/* Sticky Modern navigation panel */}
        <Navbar activeSection={activeSection} onNavClick={handleNavClick} />

        {/* Hero Entry Section */}
        <Hero onNavClick={handleNavClick} />

        {/* Professional biography presentation */}
        <About />

        {/* Competency interactive list meters */}
        <Skills />

        {/* IT specialist Command line diagnostics playground */}
        <section className="py-24 relative overflow-hidden bg-slate-950/20 border-t border-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-blue-950/30 border border-blue-500/20 text-blue-400 font-mono text-[11px] rounded-full font-semibold uppercase">
                🚀 Dynamic Sandbox
              </span>
              <h2 className="text-3xl sm:text-4xl font-sans font-extrabold text-white tracking-tight">
                IT Diagnostics Playground
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Try out an interactive demonstration of Roland's troubleshooting process. Run network diagnostic routines or solve server issues.
              </p>
            </div>
            
            <ItPlayground />
          </div>
        </section>

        {/* Academic path with course focus items */}
        <Education />

        {/* Milestones & vertical timeline */}
        <Experience />

        {/* Project grid specs modal card drawer */}
        <Projects />

        {/* Stateful connection contact form SMTP */}
        <Contact />

        {/* Unified bottom copyright layout */}
        <Footer onNavClick={handleNavClick} />
      </div>
    </div>
  );
}

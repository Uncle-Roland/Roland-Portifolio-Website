import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { EDUCATION } from '../data';
import { BookOpen, Calendar, MapPin, GraduationCap, ChevronRight, CheckCircle2, Sparkles } from 'lucide-react';

export const Education: React.FC = () => {
  const [selectedCourseIdx, setSelectedCourseIdx] = useState<number>(0);

  const activeCourse = EDUCATION.coursework[selectedCourseIdx];

  return (
    <section id="education" className="py-24 relative overflow-hidden bg-slate-950/40 border-t border-slate-900">
      {/* Background decoration */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-purple-600/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 text-blue-400 font-mono text-xs uppercase tracking-wider pill-badge">
            <GraduationCap size={12} className="text-blue-400" />
            <span>Academic Pipeline</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-extrabold text-white tracking-tight">
            Education & Academy Path
          </h2>
          <p className="text-slate-300/80 text-sm sm:text-base font-light">
            Establishing a robust, formal baseline in computing standards, systems architecture, secure network routes, and full-stack software.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Academic Credentials Overview Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative p-6 sm:p-8 rounded-2xl glass-panel shadow-xl space-y-6 overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-bl-full blur-xl pointer-events-none" />
              
              {/* Institution badge */}
              <div className="flex items-start justify-between">
                <div className="p-3 bg-white/5 border border-white/10 text-blue-400 rounded-xl">
                  <GraduationCap size={24} />
                </div>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/30 border border-emerald-500/20 px-2.5 py-1 rounded-full uppercase tracking-wider font-semibold">
                  Active Enrolled
                </span>
              </div>

              {/* Institution & Major */}
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white tracking-tight">
                  {EDUCATION.institution}
                </h3>
                <p className="text-sm font-mono text-blue-400 font-semibold">
                  {EDUCATION.degree}
                </p>
              </div>

              {/* Details (Period, Location) */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 text-xs font-mono text-slate-300">
                <div className="flex items-center space-x-2">
                  <Calendar size={14} className="text-slate-400" />
                  <span>{EDUCATION.period}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin size={14} className="text-slate-400" />
                  <span>Harare, Zimbabwe</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans pt-1">
                {EDUCATION.description}
              </p>
            </div>

            {/* Quick quote / inspiration box */}
            <div className="p-5 glass-panel rounded-2xl flex items-start space-x-3">
              <Sparkles className="text-purple-400 shrink-0 mt-0.5" size={16} />
              <div className="space-y-1">
                <h5 className="text-xs font-mono font-bold text-white uppercase tracking-wider">Synergetic Focus</h5>
                <p className="text-xs text-slate-300 leading-relaxed font-light">
                  "Formal academics provide the foundation, while continuous independent lab simulations build real-world diagnostics competence."
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Coursework Module Console */}
          <div className="lg:col-span-7 rounded-2xl glass-panel shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[380px]">
            
            {/* Subject Tabs Drawer */}
            <div className="md:col-span-5 bg-white/5 border-b md:border-b-0 md:border-r border-white/10 p-4 space-y-1.5 flex flex-row md:flex-col overflow-x-auto md:overflow-x-visible">
              <span className="hidden md:block text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold mb-3 px-3">
                Select Curriculum
              </span>
              
              {EDUCATION.coursework.map((course, idx) => {
                const isSelected = selectedCourseIdx === idx;
                return (
                  <button
                    key={course.name}
                    onClick={() => setSelectedCourseIdx(idx)}
                    className={`w-full text-left px-3.5 py-3 rounded-xl text-xs sm:text-sm font-mono font-medium transition-all duration-150 flex items-center justify-between whitespace-nowrap md:whitespace-normal cursor-pointer ${
                      isSelected
                        ? 'bg-blue-600/20 border border-blue-500/30 text-white'
                        : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <span>{course.name}</span>
                    <ChevronRight size={14} className={`hidden md:block transition-transform ${isSelected ? 'translate-x-0.5 text-blue-400' : 'text-transparent'}`} />
                  </button>
                );
              })}
            </div>

            {/* Selected Subject Description Window */}
            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCourse.name}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-blue-400 font-bold uppercase tracking-widest">
                      ACADEMIC FOCUS MODULE
                    </span>
                    <h4 className="text-lg font-bold text-white tracking-tight">
                      {activeCourse.name} Science
                    </h4>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans font-light">
                    {activeCourse.description}
                  </p>

                  {/* Competencies acquired */}
                  <div className="space-y-3">
                    <span className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold">
                      Key Competencies Acquired
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeCourse.skillsGained.map((skill) => (
                        <div key={skill} className="flex items-center space-x-2 text-xs text-slate-300">
                          <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                          <span>{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Status footer inside folder panel */}
              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-slate-400">
                <div className="flex items-center space-x-1.5">
                  <BookOpen size={12} />
                  <span>Module Status: SECURED</span>
                </div>
                <span>CREDITS: PASS</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

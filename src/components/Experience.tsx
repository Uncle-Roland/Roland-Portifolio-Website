import React from 'react';
import { motion } from 'motion/react';
import { EXPERIENCE } from '../data';
import { LucideIcon } from './LucideIcon';
import { Briefcase, Calendar, CheckSquare, Sparkles } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-slate-950/20 border-t border-slate-900">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-600/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <div className="inline-flex items-center space-x-2 text-blue-400 font-mono text-xs uppercase tracking-wider pill-badge">
            <Briefcase size={12} className="text-blue-400" />
            <span>IT Milestone Log</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-extrabold text-white tracking-tight">
            Milestones & Experience
          </h2>
          <p className="text-slate-300/80 text-sm sm:text-base font-light">
            Showcasing a background of applied laboratory challenges, community systems support, and dedicated web engineering.
          </p>
        </div>

        {/* Timeline container */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical central timeline line */}
          <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-0.5 bg-gradient-to-b from-blue-500 via-indigo-500 to-purple-600 opacity-20 pointer-events-none" />

          <div className="space-y-12">
            {EXPERIENCE.map((exp, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={exp.title}
                  className={`relative flex flex-col md:flex-row items-stretch ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline bullet node */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-2 z-20">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-black/80 border border-white/20 text-blue-400 shadow-lg shadow-blue-500/10">
                      <LucideIcon name={exp.iconName} size={14} />
                    </div>
                  </div>

                  {/* Spacer column for desktop symmetry */}
                  <div className="hidden md:block w-1/2" />

                  {/* Experience timeline card */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    whileHover={{ y: -4 }}
                    className="w-full md:w-[45%] ml-10 md:ml-0 p-6 glass-panel glass-panel-hover rounded-2xl shadow-xl space-y-4 relative overflow-hidden"
                  >
                    {/* Glowing effect inside card */}
                    <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-blue-500/5 to-transparent rounded-bl-full pointer-events-none" />

                    {/* Timeline date / category */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center space-x-1.5 text-[11px] font-mono text-slate-300">
                        <Calendar size={12} className="text-slate-400" />
                        <span>{exp.period}</span>
                      </div>
                      {exp.badge && (
                        <span className="text-[9px] font-mono font-bold tracking-wider text-blue-400 bg-blue-950/40 border border-blue-500/20 px-2 py-0.5 rounded uppercase">
                          {exp.badge}
                        </span>
                      )}
                    </div>

                    {/* Header */}
                    <div className="space-y-1">
                      <h3 className="text-md sm:text-lg font-bold text-white tracking-tight">
                        {exp.title}
                      </h3>
                      <p className="text-xs font-mono text-slate-400">
                        {exp.company}
                      </p>
                    </div>

                    {/* Description bullet lists */}
                    <div className="space-y-2 pt-3 border-t border-white/10">
                      {exp.description.map((bullet, bulletIdx) => (
                        <div key={bulletIdx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed font-sans font-light">
                          <CheckSquare size={13} className="text-blue-500 shrink-0 mt-1" />
                          <span>{bullet}</span>
                        </div>
                      ))}
                    </div>

                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

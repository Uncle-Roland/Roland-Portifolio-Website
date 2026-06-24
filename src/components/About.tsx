import React from 'react';
import { motion } from 'motion/react';
import { Award, BookOpen, Clock, Activity, CheckCircle2, ChevronRight, User } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export const About: React.FC = () => {
  const iconMap: { [key: string]: any } = {
    "Technical Skills": Award,
    "Projects Completed": BookOpen,
    "Hours Coding": Clock,
    "Cloud Services": Activity,
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-950/40 border-t border-slate-900">
      {/* Background radial glow */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block - Bio text & values */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-blue-400 font-mono text-xs uppercase tracking-wider">
                <User size={14} />
                <span>About Roland</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-sans font-extrabold text-white tracking-tight">
                Cloud Computing Student at the University of Zimbabwe
              </h2>
            </div>

            <div className="space-y-4 text-slate-400 text-sm sm:text-base leading-relaxed font-sans">
              {PERSONAL_INFO.about.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* core philosophies / pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start space-x-3 glass-panel p-4 rounded-xl">
                <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg shrink-0">
                  <CheckCircle2 size={16} />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wide">Cloud Automation</h4>
                  <p className="text-xs text-slate-300 mt-1">Deploying virtualized environments, serverless endpoints, and scalable cloud nodes.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 glass-panel p-4 rounded-xl">
                <div className="p-2 bg-purple-500/10 text-purple-400 rounded-lg shrink-0">
                  <CheckCircle2 size={16} />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wide">AI & Algorithms</h4>
                  <p className="text-xs text-slate-300 mt-1">Refining intelligent systems, search patterns, heuristics, and classification pipelines.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Block - Accomplishments bento grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {PERSONAL_INFO.stats.map((stat, idx) => {
              const Icon = iconMap[stat.label] || Award;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="p-6 glass-panel glass-panel-hover rounded-2xl space-y-4 shadow-xl flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <div className="p-2 bg-white/5 rounded-lg border border-white/10 text-blue-400">
                      <Icon size={18} />
                    </div>
                    <ChevronRight size={14} className="text-slate-400" />
                  </div>
                  <div>
                    <span className="block text-3xl font-extrabold text-white tracking-tight font-sans">
                      {stat.value}
                    </span>
                    <span className="block text-xs font-mono text-slate-300 uppercase tracking-wide mt-1">
                      {stat.label}
                    </span>
                  </div>
                </motion.div>
              );
            })}

            {/* Large full-width card in bento grid */}
            <div className="col-span-2 p-5 glass-panel rounded-2xl flex items-center justify-between">
              <div className="space-y-1">
                <span className="block text-xs font-mono text-blue-300 uppercase tracking-wide font-semibold">Location Platform</span>
                <span className="block text-sm text-white font-semibold">{PERSONAL_INFO.location}</span>
              </div>
              <div className="text-[10px] font-mono text-slate-300 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
                ping_latency: 24ms
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

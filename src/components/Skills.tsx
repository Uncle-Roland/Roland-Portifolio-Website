import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LucideIcon } from './LucideIcon';
import { SKILLS } from '../data';
import { Cpu, Terminal, Layers } from 'lucide-react';

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { label: 'All Competencies', id: 'all' },
    { label: 'Cloud & AI', id: 'cloud-ai' },
    { label: 'Systems & Linux', id: 'systems' },
    { label: 'Web Technologies', id: 'dev' },
    { label: 'Core Professional', id: 'core' },
  ];

  const getFilteredSkills = () => {
    if (activeCategory === 'all') return SKILLS;
    if (activeCategory === 'cloud-ai') {
      return SKILLS.filter(s => s.category === 'cloud' || s.category === 'ai');
    }
    if (activeCategory === 'systems') {
      return SKILLS.filter(s => s.category === 'systems');
    }
    if (activeCategory === 'dev') {
      return SKILLS.filter(s => s.category === 'development');
    }
    return SKILLS.filter(s => s.category === 'core');
  };

  const filteredSkills = getFilteredSkills();

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-950/20 border-t border-slate-900">
      {/* Background radial highlight */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 text-blue-400 font-mono text-xs uppercase tracking-wider pill-badge">
            <Layers size={12} className="text-blue-400" />
            <span>Interactive Toolkit</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-extrabold text-white tracking-tight">
            Technical & Professional Skills
          </h2>
          <p className="text-slate-300/80 text-sm sm:text-base font-light">
            Continuously developing competencies across cloud architectures, systems virtualization, artificial intelligence, and modern web software.
          </p>
        </div>

        {/* Category Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 text-xs font-mono font-medium rounded-xl border transition-all duration-200 ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 border-transparent text-white shadow-lg shadow-blue-600/15'
                  : 'bg-white/5 border-white/10 text-slate-300 hover:text-white hover:border-white/20 hover:bg-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25, delay: index * 0.03 }}
                whileHover={{ y: -6 }}
                className="group relative p-6 rounded-2xl glass-panel glass-panel-hover shadow-xl flex flex-col justify-between space-y-6"
              >
                {/* Background active card glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="space-y-4">
                  {/* Skill Card Header */}
                  <div className="flex items-start justify-between">
                    <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-blue-400 group-hover:text-purple-400 group-hover:border-white/20 transition-colors">
                      <LucideIcon name={skill.iconName} size={22} />
                    </div>
                    <span className="text-[10px] font-mono text-slate-300 uppercase bg-white/5 border border-white/10 px-2.5 py-1 rounded-md">
                      {skill.category}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-1.5">
                    <h3 className="text-md font-bold text-white tracking-tight group-hover:text-blue-300 transition-colors">
                      {skill.name}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed min-h-12">
                      {skill.details}
                    </p>
                  </div>
                </div>

                {/* Proficiency Gauge */}
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-slate-400">COMPETENCY</span>
                    <span className="text-blue-400 font-semibold group-hover:text-purple-400 transition-colors">
                      {skill.proficiency}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-black/40 rounded-full overflow-hidden border border-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.proficiency}%` }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

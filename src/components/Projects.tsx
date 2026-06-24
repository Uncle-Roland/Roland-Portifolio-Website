import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data';
import { Project } from '../types';
import { Github, ExternalLink, Calendar, FolderGit2, X, Check, Code, Network, Wrench, Cloud, BrainCircuit, Server, Settings, Cpu } from 'lucide-react';

// Beautiful, dynamic CSS-based mockups representing the projects
const ProjectGraphic: React.FC<{ type: string }> = ({ type }) => {
  if (type === 'fake_news_project') {
    return (
      <div className="w-full h-44 bg-slate-950 relative overflow-hidden flex flex-col justify-between p-4 border-b border-white/10 group-hover:border-purple-500/10 transition-colors">
        {/* Background neural matrix scan line */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:16px_16px]" />
        <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-30 animate-pulse" />
        
        {/* Mock ML header */}
        <div className="flex items-center justify-between z-10">
          <div className="flex items-center space-x-1.5 bg-slate-900/80 px-2 py-0.5 rounded border border-white/5">
            <span className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-ping"></span>
            <span className="text-[8px] font-mono text-slate-300">Model Pipeline: Supervised ML</span>
          </div>
          <span className="text-[8px] font-mono text-slate-400 font-semibold">Class: NLP-Linear</span>
        </div>

        {/* NLP Preprocessing & Probability classification UI */}
        <div className="relative z-10 flex items-center justify-between h-24 gap-4 px-2">
          {/* Mock Document parsing stream */}
          <div className="flex-1 flex flex-col justify-center font-mono text-[7px] sm:text-[8px] text-slate-400 space-y-1.5 border-r border-white/5 pr-2">
            <div className="text-purple-400 font-bold uppercase tracking-wider text-[6px]">Input Article Analyser:</div>
            <div className="bg-white/5 px-2 py-1 rounded text-slate-300 leading-normal border border-white/5 truncate max-w-[130px]">
              "Breaking: AI passes Turing test..."
            </div>
            <div className="text-[7px] text-slate-500 flex items-center space-x-1 font-mono">
              <span>Tokenizing...</span>
              <span className="text-blue-400 font-bold">TF-IDF Vector</span>
            </div>
          </div>

          {/* Model outputs dial */}
          <div className="flex flex-col items-center justify-center min-w-[80px]">
            <div className="px-2.5 py-1 bg-rose-950/40 border border-rose-500/30 text-rose-400 rounded-lg text-center shadow-lg font-mono font-bold text-[9px] uppercase tracking-wider animate-pulse">
              Predict: Fake
            </div>
            <div className="text-[7px] font-mono text-slate-400 mt-1.5 text-center">
              Conf: <span className="text-rose-400 font-bold">94.2%</span>
            </div>
          </div>
        </div>

        {/* Model evaluation footer */}
        <div className="flex items-center justify-between text-[8px] font-mono text-slate-500 z-10">
          <span>NLP-Engine: scikit-learn</span>
          <span className="text-emerald-400">Accuracy: 95.8%</span>
        </div>
      </div>
    );
  }

  if (type === 'todolist_project') {
    return (
      <div className="w-full h-44 bg-slate-950 relative overflow-hidden flex flex-col justify-between p-4 border-b border-white/10 group-hover:border-blue-500/10 transition-colors">
        {/* Background check pattern */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:14px_14px]" />
        
        {/* Task list header */}
        <div className="flex items-center justify-between z-10">
          <div className="flex items-center space-x-1.5 bg-slate-900/80 px-2 py-0.5 rounded border border-white/5">
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
            <span className="text-[8px] font-mono text-slate-300">Workspace: Daily Log</span>
          </div>
          <span className="text-[8px] font-mono text-emerald-400 bg-emerald-950/40 px-2.5 py-0.5 rounded border border-emerald-500/20 uppercase font-bold text-[7px]">3/4 Completed</span>
        </div>

        {/* Mock to-do task items */}
        <div className="relative z-10 flex flex-col justify-center h-24 pl-4 space-y-1.5">
          <div className="flex items-center space-x-2 text-slate-500 line-through text-[8px] sm:text-[9px] font-mono font-light">
            <div className="w-3 h-3 rounded bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Check size={8} />
            </div>
            <span>Integrate Natural Language model</span>
          </div>
          <div className="flex items-center space-x-2 text-slate-500 line-through text-[8px] sm:text-[9px] font-mono font-light">
            <div className="w-3 h-3 rounded bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Check size={8} />
            </div>
            <span>Perform multi-dataset validation</span>
          </div>
          <div className="flex items-center space-x-2 text-slate-200 text-[8px] sm:text-[9px] font-mono">
            <div className="w-3 h-3 rounded bg-blue-950/40 border border-blue-500/30 flex items-center justify-center text-blue-400 animate-pulse" />
            <span className="font-medium text-white">Deploy client-side persistence</span>
          </div>
          <div className="flex items-center space-x-2 text-slate-500 line-through text-[8px] sm:text-[9px] font-mono font-light">
            <div className="w-3 h-3 rounded bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Check size={8} />
            </div>
            <span>Push commits to GitHub</span>
          </div>
        </div>

        {/* Storage status footer */}
        <div className="flex items-center justify-between text-[8px] font-mono text-slate-500 z-10">
          <span>Engine: Local Storage API</span>
          <span className="text-blue-400 font-semibold">Offline Persistent</span>
        </div>
      </div>
    );
  }

  if (type === 'cloud_project') {
    return (
      <div className="w-full h-44 bg-slate-950 relative overflow-hidden flex flex-col justify-between p-4 border-b border-white/10 group-hover:border-blue-500/10 transition-colors">
        {/* Background grid */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#0284c7_1px,transparent_1px),linear-gradient(to_bottom,#0284c7_1px,transparent_1px)] bg-[size:20px_20px]" />
        
        {/* Cloud pipeline header */}
        <div className="flex items-center justify-between z-10">
          <div className="flex items-center space-x-1.5 bg-slate-900/80 px-2 py-0.5 rounded border border-white/5">
            <Cloud size={10} className="text-sky-400 animate-pulse" />
            <span className="text-[8px] font-mono text-slate-300">AWS: S3-Lambda Pipeline</span>
          </div>
          <span className="text-[8px] font-mono text-sky-400 bg-sky-950/40 px-2.5 py-0.5 rounded border border-sky-500/20 uppercase font-bold text-[7px]">Active Trigger</span>
        </div>

        {/* Visual cloud representation */}
        <div className="relative z-10 flex items-center justify-between h-24 px-2">
          <div className="flex flex-col items-center justify-center space-y-1">
            <div className="p-2 bg-white/5 border border-white/10 rounded-lg text-slate-300">
              <Server size={14} />
            </div>
            <span className="text-[7px] font-mono text-slate-400">s3://uploads</span>
          </div>
          
          <div className="flex-1 flex flex-col items-center justify-center px-2">
            <div className="w-full h-0.5 bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-500 relative">
              <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 bg-indigo-600 rounded-full flex items-center justify-center border border-indigo-400 animate-pulse">
                <Settings size={8} className="text-white animate-spin" />
              </div>
            </div>
            <span className="text-[7px] font-mono text-indigo-400 mt-2">Trigger Event</span>
          </div>

          <div className="flex flex-col items-center justify-center space-y-1">
            <div className="p-2 bg-emerald-950/40 border border-emerald-500/20 rounded-lg text-emerald-400">
              <Cpu size={14} />
            </div>
            <span className="text-[7px] font-mono text-emerald-400">Lambda Proc</span>
          </div>
        </div>

        {/* Cloud Status Footer */}
        <div className="flex items-center justify-between text-[8px] font-mono text-slate-500 z-10">
          <span>Region: Serverless Node</span>
          <span className="text-emerald-400">CloudWatch: 200 OK</span>
        </div>
      </div>
    );
  }

  if (type === 'ai_project') {
    return (
      <div className="w-full h-44 bg-slate-950 relative overflow-hidden flex flex-col justify-between p-4 border-b border-white/10 group-hover:border-purple-500/10 transition-colors">
        {/* Background circuit lines */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#818cf8_1px,transparent_1px)] [background-size:16px_16px]" />
        
        {/* Search agent header */}
        <div className="flex items-center justify-between z-10">
          <div className="flex items-center space-x-1.5 bg-slate-900/80 px-2 py-0.5 rounded border border-white/5">
            <BrainCircuit size={10} className="text-indigo-400" />
            <span className="text-[8px] font-mono text-slate-300">CS50 AI: A* Solver</span>
          </div>
          <span className="text-[8px] font-mono text-emerald-400 bg-emerald-950/40 px-2.5 py-0.5 rounded border border-emerald-500/20 uppercase font-bold text-[7px]">Optimal Path</span>
        </div>

        {/* Visual grid representing the solver */}
        <div className="relative z-10 flex items-center justify-center h-24">
          <div className="grid grid-cols-5 gap-1 bg-white/5 p-1.5 rounded-lg border border-white/10">
            <div className="w-3.5 h-3.5 rounded bg-blue-500/80 flex items-center justify-center text-[7px] font-bold font-mono text-white">S</div>
            <div className="w-3.5 h-3.5 rounded bg-indigo-500/40 flex items-center justify-center text-[6px] font-mono text-indigo-300">•</div>
            <div className="w-3.5 h-3.5 rounded bg-slate-800" />
            <div className="w-3.5 h-3.5 rounded bg-slate-800" />
            <div className="w-3.5 h-3.5 rounded bg-slate-800" />

            <div className="w-3.5 h-3.5 rounded bg-slate-800" />
            <div className="w-3.5 h-3.5 rounded bg-indigo-500/40 flex items-center justify-center text-[6px] font-mono text-indigo-300">•</div>
            <div className="w-3.5 h-3.5 rounded bg-indigo-500/40 flex items-center justify-center text-[6px] font-mono text-indigo-300">•</div>
            <div className="w-3.5 h-3.5 rounded bg-slate-800" />
            <div className="w-3.5 h-3.5 rounded bg-slate-800" />

            <div className="w-3.5 h-3.5 rounded bg-slate-800" />
            <div className="w-3.5 h-3.5 rounded bg-slate-800" />
            <div className="w-3.5 h-3.5 rounded bg-indigo-500/40 flex items-center justify-center text-[6px] font-mono text-indigo-300">•</div>
            <div className="w-3.5 h-3.5 rounded bg-indigo-500/40 flex items-center justify-center text-[6px] font-mono text-indigo-300">•</div>
            <div className="w-3.5 h-3.5 rounded bg-emerald-500/80 flex items-center justify-center text-[7px] font-bold font-mono text-white">E</div>
          </div>
        </div>

        {/* Search agent footer */}
        <div className="flex items-center justify-between text-[8px] font-mono text-slate-500 z-10">
          <span>Frontier: Manhattan Heuristic</span>
          <span className="text-indigo-400">States Explored: 47</span>
        </div>
      </div>
    );
  }

  if (type === 'shopping_project') {
    return (
      <div className="w-full h-44 bg-slate-950 relative overflow-hidden flex flex-col justify-between p-4 border-b border-white/10 group-hover:border-purple-500/10 transition-colors">
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#3b82f6_1px,transparent_1px),linear-gradient(to_bottom,#3b82f6_1px,transparent_1px)] bg-[size:24px_24px]" />
        
        <div className="flex items-center justify-between z-10">
          <div className="flex items-center space-x-1.5 bg-slate-900/80 px-2 py-0.5 rounded border border-white/5">
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></span>
            <span className="text-[8px] font-mono text-slate-300">CS50 AI: Shopping k-NN</span>
          </div>
          <span className="text-[8px] font-mono text-blue-400 bg-blue-950/40 px-2.5 py-0.5 rounded border border-blue-500/20 uppercase font-bold text-[7px]">Processed: 10k+</span>
        </div>

        {/* Purchase Funnel & KNN Visual */}
        <div className="relative z-10 flex items-center justify-between h-24 px-4">
          <div className="flex flex-col text-[8px] font-mono space-y-1 text-slate-300">
            <div>[Features normalized]</div>
            <div className="text-slate-500">BounceRate: <span className="text-amber-400">0.002</span></div>
            <div className="text-slate-500">PageValue: <span className="text-emerald-400">$84.20</span></div>
            <div className="text-slate-500">VisitorType: <span className="text-indigo-400">Returning</span></div>
          </div>

          <div className="flex flex-col items-center justify-center bg-blue-950/30 p-2 rounded border border-blue-500/10">
            <span className="text-[7px] font-mono text-slate-400 uppercase">Prediction</span>
            <span className="text-xs font-mono font-bold text-emerald-400 animate-pulse mt-0.5">TRANSACT: YES</span>
            <div className="text-[7px] font-mono text-slate-400 mt-1">k-NN Confidence</div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[8px] font-mono text-slate-500 z-10">
          <span>Sensitivity: 84.3%</span>
          <span className="text-blue-400">Specificity: 90.1%</span>
        </div>
      </div>
    );
  }

  if (type === 'traffic_project') {
    return (
      <div className="w-full h-44 bg-slate-950 relative overflow-hidden flex flex-col justify-between p-4 border-b border-white/10 group-hover:border-purple-500/10 transition-colors">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:20px_20px]" />
        
        <div className="flex items-center justify-between z-10">
          <div className="flex items-center space-x-1.5 bg-slate-900/80 px-2 py-0.5 rounded border border-white/5">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
            <span className="text-[8px] font-mono text-slate-300">CS50 AI: Traffic CNN</span>
          </div>
          <span className="text-[8px] font-mono text-emerald-400 bg-emerald-950/40 px-2.5 py-0.5 rounded border border-emerald-500/20 uppercase font-bold text-[7px]">TensorFlow/Keras</span>
        </div>

        {/* Visual road signs convolution mapping */}
        <div className="relative z-10 flex items-center justify-around h-24">
          {/* Traffic sign mock graphic */}
          <div className="w-12 h-12 rounded bg-red-600 border border-red-400 flex items-center justify-center rotate-45 relative shadow-[0_0_10px_rgba(220,38,38,0.3)]">
            <div className="absolute inset-0.5 border border-white flex items-center justify-center">
              <span className="-rotate-45 text-[7px] font-extrabold font-sans text-white uppercase tracking-wider leading-none">STOP</span>
            </div>
          </div>

          {/* CNN Convolution Step Indicator */}
          <div className="flex flex-col items-center justify-center font-mono">
            <span className="text-[7px] text-indigo-400 leading-none">CONV-POOL 2D</span>
            <div className="w-10 h-1 bg-gradient-to-r from-red-500 via-indigo-500 to-emerald-500 my-1 rounded" />
            <span className="text-[6px] text-slate-500">Flattening layer...</span>
          </div>

          {/* Categorized prediction confidence */}
          <div className="flex flex-col items-start font-mono space-y-1">
            <div className="text-[7px] text-slate-400">Softmax Output:</div>
            <div className="text-[8px] text-emerald-400 font-bold bg-emerald-950/30 px-1.5 py-0.5 rounded border border-emerald-500/20 flex items-center space-x-1">
              <span>Class 14:</span>
              <span className="animate-pulse">99.8%</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[8px] font-mono text-slate-500 z-10">
          <span>Categories: 43 Sign Types</span>
          <span className="text-emerald-400">Loss: 0.084</span>
        </div>
      </div>
    );
  }

  // Fallback default mockup
  return (
    <div className="w-full h-44 bg-slate-950 relative overflow-hidden flex flex-col justify-between p-4 border-b border-white/10">
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:12px_12px]" />
      <div className="flex items-center justify-between z-10">
        <span className="text-[9px] font-mono text-blue-400 font-semibold bg-blue-950/40 border border-blue-500/20 px-2 py-0.5 rounded">Terminal Sandbox</span>
        <span className="text-[8px] font-mono text-slate-500">Node: OK</span>
      </div>
      <div className="relative z-10 h-24 flex items-center justify-center">
        <Code className="text-slate-700 animate-pulse" size={40} />
      </div>
      <div className="flex items-center justify-between text-[8px] font-mono text-slate-500 z-10">
        <span>Standard: Active</span>
        <span className="text-emerald-400">Status: Stable</span>
      </div>
    </div>
  );
};

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'web' | 'ai'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { label: 'All Projects', id: 'all' },
    { label: 'Artificial Intelligence', id: 'ai' },
    { label: 'Web Development', id: 'web' },
  ];

  const filteredProjects = filter === 'all' 
    ? PROJECTS 
    : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-slate-950/40 border-t border-slate-900">
      {/* Background radial spotlight */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 text-blue-400 font-mono text-xs uppercase tracking-wider pill-badge">
            <FolderGit2 size={12} className="text-blue-400" />
            <span>Interactive Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-extrabold text-white tracking-tight">
            Academic & Practical Projects
          </h2>
          <p className="text-slate-300/80 text-sm sm:text-base font-light">
            Exploring concrete, hands-on implementations detailing artificial intelligence, natural language classifiers, and responsive single-page applications.
          </p>
        </div>

        {/* Category Filter Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id as any)}
              className={`px-4 py-2 text-xs font-mono font-medium rounded-xl border transition-all duration-200 cursor-pointer ${
                filter === cat.id
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 border-transparent text-white shadow-lg'
                  : 'bg-white/5 border-white/10 text-slate-300 hover:text-white hover:border-white/25'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col justify-between glass-panel glass-panel-hover rounded-2xl overflow-hidden shadow-xl"
              >
                <div>
                  {/* Custom CSS visual mockup illustration */}
                  <ProjectGraphic type={project.image} />

                  {/* Info Area */}
                  <div className="p-6 space-y-4">
                    {/* Tags Grid */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span key={tag} className="text-[10px] font-mono text-slate-300 bg-white/5 border border-white/10 px-2 py-0.5 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-blue-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans font-light line-clamp-3">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer Buttons with Modal Trigger */}
                <div className="px-6 pb-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="text-xs font-mono text-blue-400 hover:text-blue-300 font-semibold flex items-center space-x-1 cursor-pointer"
                  >
                    <span>View Specifications</span>
                    <ExternalLink size={12} />
                  </button>

                  <div className="flex items-center space-x-3 text-slate-300">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-white/5 border border-white/10 rounded-lg hover:text-white hover:bg-white/15 transition-all shadow cursor-pointer"
                      title="GitHub Repository"
                    >
                      <Github size={14} />
                    </a>
                    {project.liveUrl !== '#' && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-white/5 border border-white/10 rounded-lg hover:text-white hover:bg-white/15 transition-all shadow cursor-pointer"
                        title="Live Demonstration"
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Detailed Specification Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Blur backdrop overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-black/60 backdrop-blur-md"
              />

              {/* Modal Card Content */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                className="relative glass-panel backdrop-blur-2xl rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl z-10 border border-white/10 bg-slate-900/80"
              >
                {/* Modal header details */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/5">
                  <div className="flex items-center space-x-2">
                    <div className="p-1.5 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-lg">
                      {selectedProject.category === 'networking' ? <Network size={14} /> : selectedProject.category === 'it-support' ? <Wrench size={14} /> : <Code size={14} />}
                    </div>
                    <span className="text-[10px] font-mono text-slate-300 font-semibold uppercase tracking-wider">
                      SPECIFICATION MANUAL: {selectedProject.category}
                    </span>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-1.5 bg-black/40 border border-white/10 text-slate-300 hover:text-white rounded-lg transition-colors cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Modal Scroll Body */}
                <div className="p-6 max-h-[75vh] overflow-y-auto space-y-6">
                  {/* Title and stats summary */}
                  <div className="space-y-2">
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {selectedProject.title}
                    </h3>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {selectedProject.tags.map((tag) => (
                        <span key={tag} className="text-[9px] font-mono text-slate-300 bg-white/5 border border-white/10 px-2 py-0.5 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* In-depth descriptions */}
                  <div className="space-y-4 pt-4 border-t border-white/10">
                    <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">Architectural Summary</h4>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans font-light">
                      {selectedProject.detailedDescription}
                    </p>
                  </div>

                  {/* Core specifications highlights */}
                  <div className="space-y-3 pt-4">
                    <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">Key Functional Outcomes</h4>
                    <div className="space-y-2">
                      {selectedProject.keyFeatures.map((feature, idx) => (
                        <div key={idx} className="flex items-start space-x-3 text-xs sm:text-sm text-slate-300 bg-white/5 p-3 rounded-xl border border-white/10">
                          <Check className="text-emerald-400 shrink-0 mt-0.5" size={14} />
                          <span className="font-sans font-light">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Modal CTA footer */}
                <div className="px-6 py-4 border-t border-white/10 bg-white/5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <span className="text-[10px] font-mono text-slate-400">
                    SOP-REV: 2026.06.24.01
                  </span>

                  <div className="flex items-center space-x-3">
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center space-x-2 px-4 py-2.5 bg-white/5 border border-white/10 hover:bg-white/15 text-xs font-mono font-bold text-white rounded-xl transition cursor-pointer"
                    >
                      <Github size={14} />
                      <span>Code Repo</span>
                    </a>
                    {selectedProject.liveUrl !== '#' && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90 text-xs font-mono font-bold text-white rounded-xl transition shadow-lg cursor-pointer"
                      >
                        <ExternalLink size={14} />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { 
  Code2, 
  Terminal, 
  Coffee, 
  Binary, 
  Atom, 
  Palette, 
  FileCode, 
  Layers, 
  GitBranch, 
  Github, 
  Laptop, 
  Figma, 
  Cpu, 
  Wrench, 
  Sparkles 
} from 'lucide-react';
import { skillsData } from '../data/portfolio';

// Icon mapper helper
const iconMap = {
  Code2,
  Terminal,
  Coffee,
  Binary,
  Atom,
  Palette,
  FileCode,
  Layers,
  GitBranch,
  Github,
  Laptop,
  Figma
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');

  const categories = [
    { id: 'all', name: 'All Skills', icon: Sparkles },
    { id: 'languages', name: 'Languages', icon: Code2 },
    { id: 'frontend', name: 'Frontend', icon: Layers },
    { id: 'tools', name: 'Tools & Workflow', icon: Wrench },
  ];

  const renderCategory = (title, items, categoryKey) => {
    if (activeTab !== 'all' && activeTab !== categoryKey) return null;

    return (
      <div key={categoryKey} className="space-y-4">
        <div className="flex items-center gap-3">
          <h3 className="text-xl font-bold text-white tracking-tight">
            {title}
          </h3>
          <span className="h-px flex-1 bg-slate-800"></span>
          <span className="text-xs font-mono text-slate-400 bg-slate-800/80 px-2.5 py-0.5 rounded-full border border-slate-700">
            {items.length} skills
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((skill, index) => {
            const IconComponent = iconMap[skill.icon] || Code2;
            return (
              <div
                key={index}
                className="glass-card glass-card-hover rounded-xl p-5 border border-slate-800 flex flex-col justify-between group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-11 h-11 rounded-lg bg-gradient-to-br ${skill.color} flex items-center justify-center border border-slate-700/50 group-hover:scale-110 transition-transform`}>
                    <IconComponent className={`w-5 h-5 ${skill.textColor}`} />
                  </div>
                  <span className="text-[11px] font-mono text-slate-400 bg-slate-900/90 px-2 py-0.5 rounded border border-slate-800">
                    {skill.level}
                  </span>
                </div>

                <div>
                  <h4 className="font-semibold text-white text-base group-hover:text-indigo-300 transition-colors">
                    {skill.name}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Verified skill
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <section id="skills" className="py-24 relative bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700/60 text-xs font-mono text-indigo-400 uppercase tracking-widest">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Proficiencies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Skills & Technology Stack
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Languages, libraries, and developer tooling I actively use for building applications.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 font-semibold'
                    : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Lists by Category */}
        <div className="space-y-10">
          {renderCategory("Programming Languages", skillsData.languages, "languages")}
          {renderCategory("Frontend Engineering", skillsData.frontend, "frontend")}
          {renderCategory("Tools, Workflow & Design", skillsData.tools, "tools")}
        </div>

      </div>
    </section>
  );
}

import React from 'react';
import { 
  GraduationCap, 
  Calendar, 
  MapPin, 
  Building2, 
  BookMarked 
} from 'lucide-react';
import { educationData } from '../data/portfolio';

export default function Education() {
  return (
    <section id="education" className="py-24 relative bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700/60 text-xs font-mono text-indigo-400 uppercase tracking-widest">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education Timeline
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Formal education and foundational engineering training.
          </p>
        </div>

        {/* Education Timeline / Cards */}
        <div className="max-w-3xl mx-auto space-y-6">
          {educationData.map((edu, idx) => (
            <div
              key={idx}
              className="glass-card rounded-2xl p-6 sm:p-8 border border-slate-800 relative group hover:border-indigo-500/40 transition-all duration-300 shadow-xl"
            >
              {/* Status Badge */}
              {edu.current && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-mono mb-4">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Currently Pursuing</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                    {edu.degree}
                  </h3>
                  <div className="flex items-center gap-2 text-indigo-400 font-medium text-base mt-1">
                    <Building2 className="w-4 h-4 flex-shrink-0" />
                    <span>{edu.institution}</span>
                  </div>
                </div>

                <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 text-xs sm:text-sm text-slate-400 font-mono">
                  <div className="flex items-center gap-1.5 bg-slate-900/90 px-2.5 py-1 rounded-lg border border-slate-800">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    <span>{edu.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-900/90 px-2.5 py-1 rounded-lg border border-slate-800">
                    <MapPin className="w-3.5 h-3.5 text-rose-400" />
                    <span>{edu.location}</span>
                  </div>
                </div>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed border-t border-slate-800/80 pt-4">
                {edu.description}
              </p>

              {/* Key Academic Core Strengths */}
              <div className="mt-4 pt-4 border-t border-slate-800/60 flex flex-wrap gap-2">
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-900 text-slate-300 border border-slate-800">
                  Data Structures & Algorithms
                </span>
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-900 text-slate-300 border border-slate-800">
                  Object-Oriented Programming
                </span>
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-900 text-slate-300 border border-slate-800">
                  Web Engineering
                </span>
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-900 text-slate-300 border border-slate-800">
                  Software Engineering Principles
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

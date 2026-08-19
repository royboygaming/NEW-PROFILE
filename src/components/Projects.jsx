import React from 'react';
import { 
  FolderGit2, 
  Github, 
  ExternalLink, 
  Code2, 
  Layers, 
  Star, 
  Sparkles,
  Laptop
} from 'lucide-react';
import { projectsData, personalInfo } from '../data/portfolio';

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      {/* Background Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700/60 text-xs font-mono text-cyan-400 uppercase tracking-widest">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Featured Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Projects & Highlights
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Showcase of applications built with clean code, modern UI, and responsive design.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.map((project) => (
            <div
              key={project.id}
              className="glass-card glass-card-hover rounded-2xl border border-slate-800 flex flex-col justify-between overflow-hidden group"
            >
              {/* Card Header & Preview Banner */}
              <div className="relative h-48 bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 p-6 flex flex-col justify-between border-b border-slate-800/80">
                
                {/* Decorative background lines */}
                <div className="absolute inset-0 bg-grid-pattern opacity-40"></div>

                <div className="flex items-center justify-between z-10">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                  </div>
                  {project.featured && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-mono">
                      <Sparkles className="w-3 h-3 text-indigo-400" />
                      Featured
                    </span>
                  )}
                </div>

                {/* Visual Title in Banner */}
                <div className="z-10 flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-slate-800/90 border border-slate-700 text-indigo-400 group-hover:text-cyan-400 group-hover:scale-105 transition-all">
                    <Laptop className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider block">
                      {project.category}
                    </span>
                    <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors line-clamp-1">
                      {project.title}
                    </h3>
                  </div>
                </div>

              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                <p className="text-slate-300 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack Pills */}
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900/90 text-slate-300 border border-slate-800"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="pt-4 border-t border-slate-800/80 flex items-center gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-200 bg-slate-800/90 hover:bg-slate-700 hover:text-white border border-slate-700 transition-all duration-200"
                    >
                      <Github className="w-4 h-4" />
                      <span>Source Code</span>
                    </a>

                    <a
                      href={project.demo}
                      target={project.demo.startsWith('http') ? "_blank" : "_self"}
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-600/30 hover:shadow-indigo-600/50 transition-all duration-200"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live Preview</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub Repository Explorer Banner */}
        <div className="mt-12 glass-card rounded-2xl p-6 sm:p-8 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-slate-800/90 border border-slate-700 flex items-center justify-center text-slate-200 flex-shrink-0">
              <Github className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">
                Looking for more code & experiments?
              </h4>
              <p className="text-sm text-slate-400">
                Explore my full activity, commits, and upcoming repositories on GitHub.
              </p>
            </div>
          </div>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 transition-all duration-200 flex-shrink-0"
          >
            <span>Visit @royboygaming</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
}

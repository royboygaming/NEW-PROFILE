import React from 'react';
import { 
  User, 
  GraduationCap, 
  Code2, 
  Compass, 
  Target, 
  BookOpen, 
  CheckCircle2 
} from 'lucide-react';
import { personalInfo } from '../data/portfolio';

export default function About() {
  const cards = [
    {
      icon: GraduationCap,
      title: "Education",
      desc: "Swami Vivekanand Institute of Engineering & Technology (SVIET), Patiala, Punjab.",
      color: "text-cyan-400",
      border: "hover:border-cyan-500/40"
    },
    {
      icon: Code2,
      title: "Technical Focus",
      desc: "Frontend engineering with React & Tailwind CSS, backed by strong fundamentals in JS, Python, Java, and C++.",
      color: "text-indigo-400",
      border: "hover:border-indigo-500/40"
    },
    {
      icon: BookOpen,
      title: "Continuous Learning",
      desc: "Deepening knowledge in modern frontend frameworks, responsive UI architecture, and clean code practices.",
      color: "text-teal-400",
      border: "hover:border-teal-500/40"
    },
    {
      icon: Target,
      title: "Career Goals",
      desc: "Aspiring to join high-impact developer teams for internships and junior full stack / frontend roles.",
      color: "text-rose-400",
      border: "hover:border-rose-500/40"
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Subtle Glow Background */}
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700/60 text-xs font-mono text-indigo-400 uppercase tracking-widest">
            <User className="w-3.5 h-3.5" />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Background & Technical Journey
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Get to know my academic background, technical focus, and aspirations.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Narrative Bio */}
          <div className="lg:col-span-7 space-y-5">
            <div className="glass-card rounded-2xl p-6 sm:p-8 border border-slate-800/80 space-y-6">
              
              {/* Profile Intro Header */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 pb-5 border-b border-slate-800/80">
                <div className="relative group flex-shrink-0">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-indigo-500/40 shadow-lg shadow-indigo-500/20 group-hover:border-cyan-400/60 transition-all duration-300">
                    <img 
                      src={personalInfo.avatar || "/profile.jpg"} 
                      alt={personalInfo.name} 
                      className="w-full h-full object-cover object-[center_16%] group-hover:scale-105 transition-transform duration-300" 
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-slate-900 border-2 border-slate-800 flex items-center justify-center shadow-md">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  </div>
                </div>

                <div className="text-center sm:text-left space-y-1.5 flex-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-indigo-950/80 border border-indigo-500/30 text-xs font-mono text-cyan-300">
                    <span>Full Stack & Frontend Developer</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {personalInfo.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400">
                    B.Tech Student at <span className="text-slate-200 font-medium">SVIET Patiala, Punjab</span>
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <span>Who I Am</span>
                  <span className="w-12 h-0.5 bg-indigo-500 rounded-full"></span>
                </h3>

                {personalInfo.about.bio.map((paragraph, index) => (
                  <p key={index} className="text-slate-300 leading-relaxed text-sm sm:text-base">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Core Tenets */}
              <div className="pt-4 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-2.5 text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Clean & Semantic HTML/CSS</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Responsive Mobile-First UI</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Component-Driven React</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Algorithmic Problem Solving</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Focus Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {cards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div
                  key={idx}
                  className={`glass-card rounded-xl p-5 border border-slate-800 transition-all duration-300 ${card.border} hover:-translate-y-1`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-2.5 rounded-lg bg-slate-800/90 border border-slate-700/60 ${card.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-base font-semibold text-white">
                        {card.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}

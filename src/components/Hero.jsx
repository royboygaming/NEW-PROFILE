import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  FileDown, 
  Mail, 
  Github, 
  Linkedin, 
  Terminal, 
  Sparkles, 
  MapPin, 
  GraduationCap,
  User,
  Code2
} from 'lucide-react';
import { personalInfo } from '../data/portfolio';

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % personalInfo.shortRoles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section 
      id="home" 
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden bg-grid-pattern bg-radial-gradient"
    >
      {/* Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-indigo-600/15 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
          
          {/* Left Column: Intro & Actions */}
          <div className="flex-1 text-center lg:text-left space-y-6 max-w-2xl">
            
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-500/30 text-xs font-medium text-indigo-300 backdrop-blur-md shadow-inner">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Available for Internships & Projects</span>
            </div>

            {/* Main Greeting & Name */}
            <div className="space-y-2">
              <h2 className="text-base sm:text-lg font-mono text-cyan-400 font-medium tracking-wide">
                Hi there, I'm
              </h2>
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white">
                <span className="text-gradient">{personalInfo.name}</span>
              </h1>
              
              {/* Dynamic Animated Role */}
              <div className="h-10 flex items-center justify-center lg:justify-start">
                <div className="flex items-center gap-2 text-xl sm:text-2xl lg:text-3xl font-bold">
                  <span className="text-slate-400">A passionate</span>
                  <span className="text-gradient-primary border-b-2 border-indigo-500/50 pb-0.5 transition-all duration-300">
                    {personalInfo.shortRoles[currentRoleIndex]}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Summary Bio */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              Student developer at <span className="text-slate-100 font-semibold">{personalInfo.college}</span>, crafting responsive, high-performance web applications using modern technologies like <span className="text-cyan-300 font-medium">React</span> and <span className="text-indigo-300 font-medium">Tailwind CSS</span>.
            </p>

            {/* Info Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs sm:text-sm text-slate-400 pt-1">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-rose-400" />
                <span>{personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-cyan-400" />
                <span>SVIET Patiala</span>
              </div>
            </div>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={personalInfo.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-200 bg-slate-800/90 hover:bg-slate-700 hover:text-white border border-slate-700 hover:border-slate-600 hover:-translate-y-0.5 transition-all duration-200 shadow-sm"
              >
                <FileDown className="w-4 h-4 text-indigo-400" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-slate-300 hover:text-white bg-slate-900/60 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 transition-all duration-200"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start gap-4 pt-2">
              <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold font-mono">
                Connect:
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2.5 rounded-xl bg-slate-800/60 hover:bg-indigo-600/20 text-slate-400 hover:text-white border border-slate-700/60 hover:border-indigo-500/50 transition-all duration-200 hover:scale-110"
                >
                  <Github className="w-5 h-5" />
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2.5 rounded-xl bg-slate-800/60 hover:bg-cyan-600/20 text-slate-400 hover:text-white border border-slate-700/60 hover:border-cyan-500/50 transition-all duration-200 hover:scale-110"
                >
                  <Linkedin className="w-5 h-5" />
                </a>

                <a
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Direct Email"
                  className="p-2.5 rounded-xl bg-slate-800/60 hover:bg-rose-600/20 text-slate-400 hover:text-white border border-slate-700/60 hover:border-rose-500/50 transition-all duration-200 hover:scale-110"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Profile & Code Showcase */}
          <div className="flex-1 w-full max-w-lg">
            <div className="glass-card rounded-2xl p-5 sm:p-6 border border-slate-700/80 shadow-2xl relative group hover:border-indigo-500/40 transition-all duration-300">
              
              {/* Window Header with Tab Switcher */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                </div>

                {/* Tabs */}
                <div className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-lg border border-slate-800 text-xs font-mono">
                  <button
                    type="button"
                    onClick={() => setActiveTab('profile')}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-all cursor-pointer ${
                      activeTab === 'profile'
                        ? 'bg-indigo-600 text-white font-semibold shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <User className="w-3.5 h-3.5" />
                    <span>Profile</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('code')}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-all cursor-pointer ${
                      activeTab === 'code'
                        ? 'bg-indigo-600 text-white font-semibold shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    <span>Config</span>
                  </button>
                </div>

                <div className="text-xs text-slate-500 font-mono hidden sm:block">React 18</div>
              </div>

              {/* Tab 1: Profile Image View */}
              {activeTab === 'profile' ? (
                <div className="space-y-4">
                  <div className="relative rounded-xl overflow-hidden border border-slate-700/60 bg-slate-900 group/img shadow-xl">
                    <img 
                      src={personalInfo.avatar || "/profile.jpg"} 
                      alt={personalInfo.name} 
                      className="w-full h-[360px] sm:h-[400px] object-cover object-[center_16%] group-hover/img:scale-105 transition-transform duration-500"
                    />

                    {/* Gradient Overlay for bottom readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-[#090d16]/30 to-transparent pointer-events-none" />

                    {/* Top Status Badge */}
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/85 backdrop-blur-md border border-emerald-500/30 text-emerald-400 text-xs font-medium shadow-lg">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                      <span>Available for Hire</span>
                    </div>

                    {/* Bottom Details Overlay */}
                    <div className="absolute bottom-3 left-3 right-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-white font-bold text-lg sm:text-xl drop-shadow-md">
                            {personalInfo.name}
                          </h3>
                          <p className="text-xs sm:text-sm text-cyan-300 font-mono drop-shadow">
                            {personalInfo.role}
                          </p>
                        </div>
                        <div className="px-2.5 py-1 rounded-lg bg-indigo-950/90 backdrop-blur-md border border-indigo-500/40 text-indigo-300 text-xs font-mono shadow-sm">
                          SVIET Patiala
                        </div>
                      </div>

                      {/* Tech Pills */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        <span className="text-[11px] px-2 py-0.5 rounded-md bg-slate-900/90 backdrop-blur-md text-cyan-300 border border-slate-700/80 font-mono">
                          ⚛️ React
                        </span>
                        <span className="text-[11px] px-2 py-0.5 rounded-md bg-slate-900/90 backdrop-blur-md text-indigo-300 border border-slate-700/80 font-mono">
                          🎨 Tailwind
                        </span>
                        <span className="text-[11px] px-2 py-0.5 rounded-md bg-slate-900/90 backdrop-blur-md text-amber-300 border border-slate-700/80 font-mono">
                          ⚡ JavaScript
                        </span>
                        <span className="text-[11px] px-2 py-0.5 rounded-md bg-slate-900/90 backdrop-blur-md text-emerald-300 border border-slate-700/80 font-mono">
                          🐍 Python
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Status */}
                  <div className="pt-2 flex items-center justify-between text-xs text-slate-400 font-mono">
                    <div className="flex items-center gap-1.5 text-emerald-400">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Ready to collaborate</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('code')}
                      className="text-slate-400 hover:text-indigo-400 flex items-center gap-1 transition-colors group/btn cursor-pointer"
                    >
                      <span>View config code</span>
                      <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              ) : (
                /* Tab 2: Code Snippet Display */
                <div>
                  <div className="font-mono text-xs sm:text-sm space-y-2 text-slate-300 overflow-x-auto min-h-[360px] sm:min-h-[400px] flex flex-col justify-center">
                    <p>
                      <span className="text-rose-400">const</span> <span className="text-yellow-300">developer</span> = &#123;
                    </p>
                    <div className="pl-4 space-y-1">
                      <p>
                        <span className="text-slate-400">name:</span> <span className="text-emerald-300">"{personalInfo.name}"</span>,
                      </p>
                      <p>
                        <span className="text-slate-400">status:</span> <span className="text-emerald-300">"Undergraduate Student"</span>,
                      </p>
                      <p>
                        <span className="text-slate-400">institution:</span> <span className="text-emerald-300">"SVIET, Patiala"</span>,
                      </p>
                      <p>
                        <span className="text-slate-400">primaryLanguages:</span> [
                        <span className="text-cyan-300">"JavaScript"</span>, 
                        <span className="text-cyan-300">"Python"</span>, 
                        <span className="text-cyan-300">"Java"</span>, 
                        <span className="text-cyan-300">"C++"</span>],
                      </p>
                      <p>
                        <span className="text-slate-400">frontendStack:</span> [
                        <span className="text-indigo-300">"React"</span>, 
                        <span className="text-indigo-300">"Tailwind CSS"</span>, 
                        <span className="text-indigo-300">"HTML5/CSS3"</span>],
                      </p>
                      <p>
                        <span className="text-slate-400">mindset:</span> <span className="text-amber-300">"Clean Code & Continuous Learning"</span>
                      </p>
                    </div>
                    <p>&#125;;</p>
                  </div>

                  {/* Card Footer Status */}
                  <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 font-mono">
                    <div className="flex items-center gap-1.5 text-emerald-400">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Ready to collaborate</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('profile')}
                      className="text-slate-400 hover:text-cyan-400 flex items-center gap-1 transition-colors group/btn cursor-pointer"
                    >
                      <span>View profile photo</span>
                      <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

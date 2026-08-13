import React, { useState } from 'react';
import { ExternalLink, Github, Play, ShieldAlert, Cpu, Terminal, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectDemos } from './ProjectDemos';

export const Projects: React.FC = () => {
  const [activeDemoProject, setActiveDemoProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-20 border-b border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="flex items-center gap-3 font-mono text-xs text-cyan-400 font-bold uppercase tracking-widest mb-3">
              <span className="w-6 h-[2px] bg-cyan-400" />
              <span>03 // FEATURED WORK</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-sans text-slate-100 uppercase tracking-tight">
              HANDS-ON SECURITY TOOLS &amp; SYSTEMS<span className="text-cyan-400">.</span>
            </h2>
          </div>
          <p className="text-xs font-mono text-slate-400 max-w-md">
            Click <strong className="text-cyan-400 font-bold">"LAUNCH SANDBOX DEMO"</strong> on any project to interact with live vulnerability detection and log analysis simulators.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project, idx) => (
            <div
              key={project.id}
              className="bg-[#131c2e] border border-cyan-500/20 rounded-2xl hover:border-cyan-400 transition-all duration-300 p-8 flex flex-col justify-between space-y-6 group shadow-xl"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="font-mono text-xs font-bold text-cyan-400 tracking-wider">
                    0{idx + 1} / {project.category}
                  </div>
                  {project.metrics && (
                    <span className="text-[10px] font-mono font-bold text-emerald-300 bg-emerald-500/10 px-2.5 py-1 border border-emerald-500/30 rounded uppercase">
                      {project.metrics}
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-black font-sans uppercase tracking-tight text-slate-100 group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed font-sans">
                  {project.description}
                </p>

                <p className="text-xs text-slate-400 leading-relaxed font-sans border-l-2 border-cyan-400 pl-3 py-1">
                  {project.longDescription}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 bg-[#0b0f19] border border-cyan-500/20 rounded font-mono text-[11px] font-medium text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-slate-800 font-mono text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setActiveDemoProject(project)}
                    className="px-3.5 py-2.5 bg-cyan-500 text-slate-950 font-bold uppercase tracking-wider rounded-lg hover:bg-cyan-400 transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>LAUNCH SANDBOX</span>
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30 font-bold uppercase tracking-wider rounded-lg transition-all flex items-center gap-1.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>LIVE ERP APP</span>
                    </a>
                  )}
                </div>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-slate-400 hover:text-cyan-400 transition-colors py-1 font-semibold"
                  >
                    <Github className="w-4 h-4" />
                    <span>GITHUB CODE</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Project Demo Modal */}
      <ProjectDemos
        project={activeDemoProject}
        onClose={() => setActiveDemoProject(null)}
      />
    </section>
  );
};

import React from 'react';
import { Terminal, Download, Github, Linkedin, ShieldCheck, ChevronRight, Activity, Cpu } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, CERTIFICATIONS } from '../data/portfolioData';

interface HeroProps {
  onOpenTerminal: () => void;
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenTerminal, onOpenResume }) => {
  return (
    <section className="relative pt-24 pb-16 md:pt-28 md:pb-24 overflow-hidden border-b border-cyan-500/20">
      {/* Top SOC Ticker */}
      <div className="w-full bg-[#131c2e] border-y border-cyan-500/20 py-2.5 overflow-hidden mb-8">
        <div className="animate-ticker text-xs font-mono text-slate-400 tracking-widest font-semibold uppercase flex items-center gap-12">
          <span className="flex items-center gap-2 text-cyan-400"><span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" /> SOC MONITORING</span>
          <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-slate-600" /> SIEM LOG AGGREGATION</span>
          <span className="flex items-center gap-2 text-emerald-400"><span className="w-2 h-2 rounded-full bg-emerald-400" /> BURP SUITE & WEB SECURITY</span>
          <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-slate-600" /> BRUTE FORCE DETECTION</span>
          <span className="flex items-center gap-2 text-cyan-400"><span className="w-2 h-2 rounded-full bg-cyan-400" /> NETWORK TRAFFIC INSPECTION</span>
          <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-slate-600" /> DIGITAL FORENSICS</span>
          {/* Duplicate set for smooth infinite loop */}
          <span className="flex items-center gap-2 text-cyan-400"><span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" /> SOC MONITORING</span>
          <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-slate-600" /> SIEM LOG AGGREGATION</span>
          <span className="flex items-center gap-2 text-emerald-400"><span className="w-2 h-2 rounded-full bg-emerald-400" /> BURP SUITE & WEB SECURITY</span>
          <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-slate-600" /> BRUTE FORCE DETECTION</span>
          <span className="flex items-center gap-2 text-cyan-400"><span className="w-2 h-2 rounded-full bg-cyan-400" /> NETWORK TRAFFIC INSPECTION</span>
          <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-slate-600" /> DIGITAL FORENSICS</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Terminal Header Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 font-mono text-xs">
          <div className="flex items-center gap-2 text-cyan-400 bg-[#131c2e] px-4 py-2 border border-cyan-500/30 rounded-lg font-semibold shadow-inner">
            <span>root@hithesh:~$</span>
            <span className="text-slate-100">whoami</span>
            <span className="w-2 h-4 bg-cyan-400 inline-block animate-cyber-pulse" />
          </div>
          <div className="text-right text-slate-400 font-mono text-xs tracking-wider uppercase hidden sm:block">
            <span className="text-cyan-400 font-bold">CYBERSECURITY</span> // SOC ANALYST TRACK
          </div>
        </div>

        {/* Hero Section Main Body */}
        <div className="relative py-2 flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="w-full lg:w-3/5 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#131c2e] border border-cyan-500/30 rounded-full font-mono text-xs text-cyan-400 font-medium tracking-wide">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="uppercase">B.E. CSE Cybersecurity • CGPA: {PERSONAL_INFO.cgpa}</span>
            </div>

            {/* Giant Headline */}
            <div className="space-y-1">
              <div className="text-cyan-400 text-xs font-mono font-semibold uppercase tracking-[0.3em]">
                SECURITY OPERATIONS PORTFOLIO
              </div>
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tight leading-[0.9] text-slate-100 font-sans">
                HITHESH<span className="text-cyan-400">.K</span>
              </h1>
            </div>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed font-sans">
              Computer Science & Engineering student specializing in Cybersecurity — hands-on across{' '}
              <strong className="text-cyan-400 font-semibold">SOC monitoring</strong>,{' '}
              <strong className="text-emerald-400 font-semibold">web application security</strong>, and{' '}
              <strong className="text-cyan-400 font-semibold">network defense</strong>. Currently building toward an entry-level Cybersecurity / SOC Analyst role.
            </p>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <a
                href="#projects"
                className="px-6 py-3 text-xs font-mono font-bold uppercase tracking-wider bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-lg transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.3)]"
              >
                <span>EXPLORE PROJECTS</span>
                <ChevronRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenTerminal}
                className="px-5 py-3 text-xs font-mono bg-[#131c2e] border border-cyan-500/30 hover:border-cyan-400 hover:text-cyan-400 text-slate-200 rounded-lg transition-all flex items-center gap-2 font-semibold"
              >
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span>LAUNCH CLI SIMULATOR</span>
              </button>

              <button
                onClick={onOpenResume}
                className="px-4 py-3 text-xs font-mono bg-[#131c2e] border border-cyan-500/30 hover:border-cyan-400 hover:text-cyan-400 text-slate-200 rounded-lg transition-all flex items-center gap-1.5 font-semibold"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>RESUME</span>
              </button>

              <div className="flex items-center gap-2 ml-auto sm:ml-0">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-[#131c2e] border border-cyan-500/30 hover:border-cyan-400 hover:text-cyan-400 text-slate-400 rounded-lg transition-colors"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-[#131c2e] border border-cyan-500/30 hover:border-cyan-400 hover:text-cyan-400 text-slate-400 rounded-lg transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-slate-800/80 font-mono">
              <div className="p-4 bg-[#131c2e] border border-cyan-500/20 rounded-xl">
                <div className="text-3xl font-black text-cyan-400">
                  {String(PERSONAL_INFO.stats.internships).padStart(2, '0')}
                </div>
                <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mt-1">INTERNSHIPS</div>
              </div>
              <div className="p-4 bg-[#131c2e] border border-cyan-500/20 rounded-xl">
                <div className="text-3xl font-black text-emerald-400">
                  {String(PROJECTS.length).padStart(2, '0')}
                </div>
                <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mt-1">PROJECTS SHIPPED</div>
              </div>
              <div className="p-4 bg-[#131c2e] border border-cyan-500/20 rounded-xl">
                <div className="text-3xl font-black text-cyan-400">
                  {String(CERTIFICATIONS.length).padStart(2, '0')}
                </div>
                <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mt-1">CERTIFICATIONS</div>
              </div>
              <div className="p-4 bg-[#131c2e] border border-cyan-500/20 rounded-xl">
                <div className="text-3xl font-black text-emerald-400">{PERSONAL_INFO.cgpa}</div>
                <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mt-1">ACADEMIC CGPA</div>
              </div>
            </div>
          </div>

          {/* Hero Portrait Visual */}
          <div className="w-full lg:w-2/5 flex justify-center">
            <div className="relative group w-full max-w-sm">
              <div className="absolute -inset-1 bg-cyan-500/20 rounded-2xl blur-lg group-hover:bg-cyan-500/30 transition duration-500" />
              <div className="relative bg-[#131c2e] border border-cyan-500/30 rounded-2xl p-2.5 overflow-hidden shadow-2xl">
                <div className="relative h-[400px] w-full overflow-hidden rounded-xl">
                  <img
                    src={PERSONAL_INFO.heroImage}
                    alt="Hithesh K - SOC Analyst"
                    width={1195}
                    height={896}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-[#0b0f19]/20 to-transparent" />
                  
                  {/* Overlay badge */}
                  <div className="absolute bottom-3 left-3 right-3 p-3.5 bg-[#131c2e]/90 backdrop-blur-md border border-cyan-500/30 rounded-xl font-mono text-xs">
                    <div className="flex items-center justify-between text-slate-400 mb-1">
                      <span className="flex items-center gap-1.5 text-cyan-400 font-semibold">
                        <Activity className="w-3.5 h-3.5" />
                        TARGET ROLE
                      </span>
                      <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">ENTRY-LEVEL</span>
                    </div>
                    <div className="text-slate-100 font-semibold uppercase">SOC Analyst / Security Specialist</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

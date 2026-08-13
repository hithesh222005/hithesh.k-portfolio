import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { TerminalSimulator } from './components/TerminalSimulator';
import { ResumeModal } from './components/ResumeModal';
import { Cyber3DGlobe } from './components/Cyber3DGlobe';
import { SocTriagePlaybook } from './components/SocTriagePlaybook';

export default function App() {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  // Global shortcut (Cmd/Ctrl + K) to toggle interactive terminal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setTerminalOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#0b0f19] text-[#f8fafc] font-sans relative cyber-glow-bg scan-grid-bg">
      {/* Navigation Bar */}
      <Navbar
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* Main Content Sections */}
      <main>
        <Hero
          onOpenTerminal={() => setTerminalOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <About />

        <Skills />

        <Projects />

        {/* 3D Interactive Telemetry Model Section */}
        <section id="3d-globe" className="py-20 border-b border-cyan-500/20 bg-[#0b0f19] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
              <div>
                <div className="flex items-center gap-3 font-mono text-xs text-cyan-400 font-bold uppercase tracking-widest mb-2">
                  <span className="w-6 h-[2px] bg-cyan-400" />
                  <span>3D WORKING THREAT MODEL</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-slate-100 font-sans">
                  GLOBAL SOC TELEMETRY <span className="text-cyan-400">&amp; 3D SPATIAL GLOBE</span>
                </h2>
              </div>
              <p className="text-xs text-slate-400 font-mono max-w-md">
                Interactive Three.js 3D WebGL model simulating real-time global security telemetry, node routing, attack vector arcs, and SIEM payload streams.
              </p>
            </div>

            <Cyber3DGlobe />
          </div>
        </section>

        {/* SOC Incident Playbook Triage Simulator */}
        <section id="playbook" className="py-20 border-b border-cyan-500/20 bg-[#0b0f19] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SocTriagePlaybook />
          </div>
        </section>

        <Experience />

        <Contact onOpenResume={() => setResumeOpen(true)} />
      </main>

      {/* Footer */}
      <Footer onOpenTerminal={() => setTerminalOpen(true)} />

      {/* Interactive Terminal CLI Modal */}
      <TerminalSimulator
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />

      {/* Full Resume Preview & Print Modal */}
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}

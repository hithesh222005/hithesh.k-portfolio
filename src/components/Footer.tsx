import React from 'react';
import { ArrowUp, Terminal, Shield } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface FooterProps {
  onOpenTerminal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenTerminal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-8 bg-[#0b0f19] border-t border-cyan-500/20 font-mono text-xs text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 font-bold tracking-wider">
          <Shield className="w-4 h-4 text-cyan-400" />
          <span>© 2026 {PERSONAL_INFO.name.toUpperCase()} — ALL RIGHTS RESERVED</span>
        </div>

        <div className="flex items-center gap-4 text-[11px] font-semibold">
          <button
            onClick={onOpenTerminal}
            className="hover:text-cyan-400 transition-colors flex items-center gap-1.5 uppercase tracking-wider"
          >
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            <span>OPEN TERMINAL CLI</span>
          </button>
          <span className="text-cyan-400">•</span>
          <span className="uppercase tracking-wider">B.E. CSE (CYBERSECURITY)</span>
        </div>

        <button
          onClick={scrollToTop}
          className="px-3 py-2 bg-[#131c2e] border border-cyan-500/30 hover:border-cyan-400 hover:text-cyan-400 transition-colors flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-slate-100 rounded-lg"
          aria-label="Scroll back to top"
        >
          <span>TOP</span>
          <ArrowUp className="w-3.5 h-3.5 text-cyan-400" />
        </button>
      </div>
    </footer>
  );
};

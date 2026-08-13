import React, { useState, useEffect } from 'react';
import { Terminal, Shield, Menu, X, FileText, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  onOpenTerminal: () => void;
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenTerminal, onOpenResume }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'ABOUT', href: '#about' },
    { label: 'SKILLS', href: '#skills' },
    { label: 'PROJECTS', href: '#projects' },
    { label: '3D GLOBE', href: '#3d-globe' },
    { label: 'PLAYBOOK', href: '#playbook' },
    { label: 'EXPERIENCE', href: '#experience' },
    { label: 'CONTACT', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0b0f19]/90 backdrop-blur-md border-b border-cyan-500/20 py-3 shadow-2xl'
          : 'bg-[#0b0f19]/60 backdrop-blur-sm border-b border-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo & Agent Status */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-9 h-9 bg-[#131c2e] border border-cyan-500/30 rounded-lg flex items-center justify-center group-hover:border-cyan-400 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all">
            <Shield className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <div className="font-mono font-bold text-sm tracking-tight text-[#f8fafc] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-cyber-pulse shadow-[0_0_8px_#10b981]"></span>
              {PERSONAL_INFO.name}
            </div>
            <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">
              STATUS: <span className="text-emerald-400 font-bold">CYBER OPS ACTIVE</span>
            </div>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-cyan-400 transition-colors py-1 relative group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyan-400 transition-all duration-200 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onOpenTerminal}
            className="flex items-center gap-2 px-3.5 py-1.5 text-xs font-mono bg-[#131c2e] border border-cyan-500/30 rounded-lg hover:border-cyan-400 hover:text-cyan-400 text-slate-200 transition-all group"
            title="Open Interactive Terminal (Ctrl + K)"
          >
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-bold">CLI</span>
            <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] bg-slate-800 text-slate-400 rounded">
              ⌘K
            </kbd>
          </button>

          <button
            onClick={onOpenResume}
            className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-mono bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-lg transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)]"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>RESUME</span>
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-slate-400 hover:text-white bg-[#131c2e] border border-cyan-500/20 rounded-lg"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0b0f19] border-b border-cyan-500/20 px-4 pt-3 pb-6 mt-2 space-y-3 font-mono text-xs">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-slate-300 hover:text-cyan-400 transition-colors border-b border-slate-800 uppercase tracking-wider font-bold"
            >
              &gt; {link.label}
            </a>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTerminal();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#131c2e] border border-cyan-500/30 text-xs text-cyan-400 font-bold rounded-lg"
            >
              <Terminal className="w-4 h-4" />
              Launch Interactive Terminal CLI
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-cyan-500 text-slate-950 text-xs font-bold uppercase tracking-wider rounded-lg"
            >
              <FileText className="w-4 h-4" />
              View & Download Resume
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

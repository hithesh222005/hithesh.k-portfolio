import React, { useState } from 'react';
import { Search, Shield, Cpu, Lock, Terminal, Radio } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredCategories = SKILL_CATEGORIES.filter(cat => {
    const matchesCat = selectedCat === 'all' || cat.id === selectedCat;
    const matchesSearch =
      searchQuery === '' ||
      cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cat.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  return (
    <section id="skills" className="py-20 bg-[#0b0f19] border-b border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 font-mono text-xs text-cyan-400 font-bold uppercase tracking-widest mb-3">
              <span className="w-6 h-[2px] bg-cyan-400" />
              <span>02 // TECHNICAL MATRIX</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-sans text-slate-100 uppercase tracking-tight">
              TOOLING &amp; DEFENSIVE COMPETENCIES<span className="text-cyan-400">.</span>
            </h2>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-80 font-mono">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search tools (Splunk, Nmap, Burp)..."
              className="w-full pl-9 pr-4 py-2.5 bg-[#131c2e] border border-cyan-500/30 text-xs text-slate-100 focus:outline-none focus:border-cyan-400 placeholder-slate-500 font-medium rounded-lg"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 mb-8 font-mono text-xs">
          <button
            onClick={() => setSelectedCat('all')}
            className={`px-4 py-2 uppercase font-bold tracking-wider rounded-lg transition-all ${
              selectedCat === 'all'
                ? 'bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                : 'bg-[#131c2e] text-slate-400 border border-cyan-500/20 hover:text-slate-100 hover:border-cyan-400'
            }`}
          >
            ALL SKILLS
          </button>
          {SKILL_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCat(cat.id)}
              className={`px-4 py-2 uppercase font-bold tracking-wider rounded-lg transition-all ${
                selectedCat === cat.id
                  ? 'bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                  : 'bg-[#131c2e] text-slate-400 border border-cyan-500/20 hover:text-slate-100 hover:border-cyan-400'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map(cat => (
            <div
              key={cat.id}
              className="bg-[#131c2e] border border-cyan-500/20 rounded-2xl hover:border-cyan-400 transition-all p-6 space-y-4 group shadow-xl"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs font-bold tracking-wider uppercase text-slate-100 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                  {cat.name}
                </h3>
                <span className="text-[10px] font-mono font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
                  VERIFIED
                </span>
              </div>

              <p className="text-xs text-slate-300 min-h-[36px] font-sans leading-relaxed">{cat.description}</p>

              {/* Skill Badges */}
              <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-800">
                {cat.skills.map(skill => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-[#0b0f19] border border-cyan-500/20 rounded-md font-mono text-xs font-medium text-slate-200 group-hover:border-cyan-500/40 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

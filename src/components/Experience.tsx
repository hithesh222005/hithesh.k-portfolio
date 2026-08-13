import React from 'react';
import { Briefcase, Award, CheckCircle, ExternalLink, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCES, CERTIFICATIONS } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-[#0b0f19] border-b border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 font-mono text-xs text-cyan-400 font-bold uppercase tracking-widest mb-3">
            <span className="w-6 h-[2px] bg-cyan-400" />
            <span>04 // CAREER &amp; CREDENTIALS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black font-sans text-slate-100 uppercase tracking-tight">
            INTERNSHIPS &amp; VERIFIED CERTIFICATIONS<span className="text-cyan-400">.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Work Experience Timeline Column */}
          <div className="lg:col-span-7 space-y-8">
            <h3 className="text-xl font-mono font-bold uppercase tracking-wider text-slate-100 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-cyan-400" />
              Work &amp; Internship History
            </h3>

            <div className="relative pl-6 space-y-8 border-l border-cyan-500/30">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="relative group">
                  {/* Timeline Dot */}
                  <span className="absolute -left-[31px] top-1 w-3.5 h-3.5 bg-cyan-400 rounded-full ring-4 ring-[#0b0f19] group-hover:scale-125 transition-transform shadow-[0_0_10px_rgba(6,182,212,0.6)]" />

                  <div className="bg-[#131c2e] border border-cyan-500/20 rounded-2xl p-6 space-y-3 hover:border-cyan-400 transition-all shadow-xl">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                      <span className="text-cyan-400 font-bold uppercase tracking-wider">{exp.period}</span>
                      <span className="text-slate-400 flex items-center gap-1 font-semibold">
                        <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                        {exp.location}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-xl font-black font-sans uppercase tracking-tight text-slate-100">{exp.role}</h4>
                      <div className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider mt-0.5">{exp.company}</div>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed font-sans">{exp.description}</p>

                    <div className="space-y-1.5 pt-3 border-t border-slate-800 text-xs font-mono">
                      {exp.keyTakeaways.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-slate-300">
                          <span className="text-cyan-400 font-bold">&gt;</span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-5 space-y-8">
            <h3 className="text-xl font-mono font-bold uppercase tracking-wider text-slate-100 flex items-center gap-2">
              <Award className="w-5 h-5 text-emerald-400" />
              Industry Certifications
            </h3>

            <div className="space-y-4">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="bg-[#131c2e] border border-cyan-500/20 rounded-2xl hover:border-cyan-400 transition-all p-6 space-y-3 shadow-xl"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="font-sans text-base font-black uppercase tracking-tight text-slate-100">{cert.title}</h4>
                      <div className="font-mono text-xs text-cyan-400 font-bold uppercase tracking-wider mt-1">{cert.issuer} ({cert.date})</div>
                    </div>
                    <span className="p-1.5 bg-emerald-500/20 text-emerald-300 rounded border border-emerald-500/40 font-bold">
                      <CheckCircle className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="text-[11px] font-mono text-slate-400">
                    ID: <code className="text-slate-200 font-semibold">{cert.credentialId}</code>
                  </div>

                  {/* Skills verified list */}
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800 font-mono">
                    {cert.skillsVerified.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 bg-[#0b0f19] text-[10px] font-medium text-slate-200 border border-cyan-500/20 rounded"
                      >
                        ✓ {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

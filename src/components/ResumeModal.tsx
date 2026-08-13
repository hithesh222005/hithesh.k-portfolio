import React, { useState } from 'react';
import { X, Download, Printer, Shield, CheckCircle, Copy, Check } from 'lucide-react';
import { PERSONAL_INFO, SKILL_CATEGORIES, EXPERIENCES, PROJECTS, CERTIFICATIONS } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [trackFilter, setTrackFilter] = useState<'SOC' | 'PENTEST' | 'ALL'>('ALL');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyAtsText = () => {
    const text = `
HITHESH K - CYBERSECURITY & SOC ANALYST
Email: ${PERSONAL_INFO.email} | Phone: ${PERSONAL_INFO.phone} | GitHub: ${PERSONAL_INFO.githubUsername}
Location: ${PERSONAL_INFO.location}

SUMMARY:
${PERSONAL_INFO.bio}

EDUCATION:
${PERSONAL_INFO.degree} - ${PERSONAL_INFO.institution} (${PERSONAL_INFO.academicYears})
CGPA: ${PERSONAL_INFO.cgpa} / 10.0

CORE SKILLS:
${SKILL_CATEGORIES.map(c => `${c.name}: ${c.skills.join(', ')}`).join('\n')}

EXPERIENCE:
${EXPERIENCES.map(e => `${e.role} at ${e.company} (${e.period})\n- ${e.description}\nTakeaways: ${e.keyTakeaways.join('; ')}`).join('\n\n')}

PROJECTS:
${PROJECTS.map(p => `${p.title} [${p.category}]\n- ${p.longDescription}\nTech: ${p.tags.join(', ')}`).join('\n\n')}

CERTIFICATIONS:
${CERTIFICATIONS.map(c => `${c.title} - ${c.issuer} (${c.date})`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const filteredProjects = PROJECTS.filter(p => {
    if (trackFilter === 'SOC') return p.category.includes('SOC') || p.category.includes('Monitoring') || p.category.includes('Log') || p.category.includes('Integrity');
    if (trackFilter === 'PENTEST') return p.category.includes('Vulnerability') || p.category.includes('Brute-Force') || p.category.includes('Web');
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0b0f19]/90 backdrop-blur-md">
      <div className="w-full max-w-4xl max-h-[92vh] bg-[#0b0f19] border border-cyan-500/30 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#131c2e] border-b border-cyan-500/20">
          <div className="flex items-center gap-2 font-mono text-sm font-bold text-slate-100">
            <Shield className="w-4 h-4 text-cyan-400" />
            <span>HITHESH_K_RESUME.PDF</span>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            {/* Recruiter Track Filter */}
            <div className="flex items-center bg-[#0b0f19] border border-slate-700 rounded-lg p-0.5 text-[11px]">
              <button
                onClick={() => setTrackFilter('ALL')}
                className={`px-2.5 py-1 rounded-md font-bold uppercase transition-all ${
                  trackFilter === 'ALL' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                ALL FOCUS
              </button>
              <button
                onClick={() => setTrackFilter('SOC')}
                className={`px-2.5 py-1 rounded-md font-bold uppercase transition-all ${
                  trackFilter === 'SOC' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                SOC / SIEM
              </button>
              <button
                onClick={() => setTrackFilter('PENTEST')}
                className={`px-2.5 py-1 rounded-md font-bold uppercase transition-all ${
                  trackFilter === 'PENTEST' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                WEB SEC / PEN
              </button>
            </div>

            <button
              onClick={handleCopyAtsText}
              className="px-3 py-2 bg-[#0b0f19] border border-cyan-500/40 text-cyan-400 font-bold uppercase hover:bg-cyan-500/10 transition-colors flex items-center gap-1.5 rounded-lg"
              title="Copy plain text formatted for ATS submission"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'COPIED ATS TEXT' : 'COPY ATS TEXT'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-cyan-500 text-slate-950 font-bold uppercase hover:bg-cyan-400 transition-colors flex items-center gap-1.5 tracking-wider rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.3)]"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>PRINT / SAVE PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1 text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Content Body */}
        <div className="p-8 overflow-y-auto flex-1 space-y-6 font-mono text-xs text-slate-100 bg-[#0b0f19]">
          {/* Header Block */}
          <div className="border-b border-slate-800 pb-6 space-y-2">
            <h1 className="text-3xl font-black font-sans uppercase tracking-tight text-cyan-400">{PERSONAL_INFO.fullName}</h1>
            <div className="text-sm text-slate-100 font-bold uppercase tracking-wider">{PERSONAL_INFO.title}</div>
            <div className="flex flex-wrap gap-4 text-slate-400 text-[11px] pt-1">
              <span>EMAIL: {PERSONAL_INFO.email}</span>
              <span>•</span>
              <span>LOCATION: {PERSONAL_INFO.location}</span>
              <span>•</span>
              <span>GITHUB: {PERSONAL_INFO.githubUsername}</span>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold text-cyan-400 border-b border-slate-800 pb-1 uppercase tracking-widest">
              EDUCATION
            </h2>
            <div className="flex justify-between items-start">
              <div>
                <div className="font-bold text-sm text-slate-100 font-sans uppercase">{PERSONAL_INFO.degree}</div>
                <div className="text-slate-400">{PERSONAL_INFO.institution}</div>
              </div>
              <div className="text-right">
                <div className="text-cyan-400 font-bold">{PERSONAL_INFO.academicYears}</div>
                <div className="text-emerald-400 font-bold">CGPA: {PERSONAL_INFO.cgpa} / 10.0</div>
              </div>
            </div>
          </div>

          {/* Technical Skills Matrix */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold text-cyan-400 border-b border-slate-800 pb-1 uppercase tracking-widest">
              CORE TECHNICAL SKILLS
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
              {SKILL_CATEGORIES.map(cat => (
                <div key={cat.id} className="p-3 bg-[#131c2e] border border-cyan-500/20 rounded-lg">
                  <span className="font-bold text-cyan-400 uppercase tracking-wider">{cat.name}:</span>{' '}
                  <span className="text-slate-300 font-medium">{cat.skills.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Internships */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold text-cyan-400 border-b border-slate-800 pb-1 uppercase tracking-widest">
              INTERNSHIP EXPERIENCE
            </h2>
            {EXPERIENCES.map(exp => (
              <div key={exp.id} className="space-y-1 bg-[#131c2e] p-4 border border-cyan-500/20 rounded-xl">
                <div className="flex justify-between font-bold">
                  <span className="text-slate-100 uppercase tracking-wide">{exp.role} — <span className="text-cyan-400">{exp.company}</span></span>
                  <span className="text-emerald-400">{exp.period}</span>
                </div>
                <p className="text-slate-300 font-sans">{exp.description}</p>
                <ul className="list-disc list-inside text-[11px] text-slate-400 pl-2 space-y-0.5">
                  {exp.keyTakeaways.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Projects */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold text-cyan-400 border-b border-slate-800 pb-1 uppercase tracking-widest">
              KEY SECURITY PROJECTS
            </h2>
            {filteredProjects.map(proj => (
              <div key={proj.id} className="space-y-1 bg-[#131c2e] p-4 border border-cyan-500/20 rounded-xl">
                <div className="flex justify-between font-bold">
                  <span className="text-slate-100 uppercase tracking-wide">{proj.title} <span className="text-slate-400 font-normal">({proj.category})</span></span>
                  <span className="text-cyan-400 text-[11px]">{proj.tags.join(' | ')}</span>
                </div>
                <p className="text-slate-300 font-sans">{proj.longDescription}</p>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold text-cyan-400 border-b border-slate-800 pb-1 uppercase tracking-widest">
              CERTIFICATIONS
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {CERTIFICATIONS.map(cert => (
                <div key={cert.id} className="p-3 bg-[#131c2e] border border-cyan-500/20 rounded-lg">
                  <div className="font-bold text-slate-100 uppercase">{cert.title}</div>
                  <div className="text-[11px] text-emerald-400 font-semibold mt-1">{cert.issuer} ({cert.date})</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

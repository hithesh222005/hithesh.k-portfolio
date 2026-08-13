import React from 'react';
import { Shield, GraduationCap, Award, CheckCircle2, UserCheck, Terminal, Cpu } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 border-b border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 font-mono text-xs text-cyan-400 font-bold uppercase tracking-widest mb-3">
          <span className="w-6 h-[2px] bg-cyan-400" />
          <span>01 // ABOUT ANALYST</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Biography Column */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-3xl sm:text-5xl font-black font-sans text-slate-100 uppercase tracking-tight leading-tight">
              TURNING RAW LOGS INTO ACTIONABLE THREAT INTELLIGENCE<span className="text-cyan-400">.</span>
            </h2>

            <div className="space-y-4 text-slate-300 text-base leading-relaxed">
              <p>
                I am a <strong className="text-slate-100 font-semibold">Computer Science & Engineering student</strong> specializing in <strong className="text-cyan-400 font-semibold">Cybersecurity</strong> at <strong className="text-slate-100">{PERSONAL_INFO.institution}</strong> ({PERSONAL_INFO.academicYears}), holding an academic CGPA of <strong className="text-emerald-400 font-bold">{PERSONAL_INFO.cgpa}</strong>.
              </p>
              <p>
                My focus centers on SOC operations, SIEM log monitoring, web application penetration testing, and incident detection. I work hands-on with security tools — dissecting authentication logs, constructing brute-force detection scripts, and auditing web applications for OWASP Top 10 vulnerabilities like SQL Injection and Reflected XSS.
              </p>
              <p>
                Having completed three internships across SOC analysis, cyber forensics, and full-stack software development, I bring a practical understanding of how security flaws manifest in application code and how to defend against active exploits.
              </p>
            </div>

            {/* Key Value Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 font-mono">
              <div className="flex items-start gap-3 p-4 bg-[#131c2e] border border-cyan-500/20 rounded-xl">
                <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-100 uppercase tracking-wider">SOC & SIEM Monitoring</h4>
                  <p className="text-xs text-slate-400 mt-1 font-sans">Real-time alert triaging with Splunk and Wazuh log aggregation.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-[#131c2e] border border-cyan-500/20 rounded-xl">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-100 uppercase tracking-wider">Web Penetration Testing</h4>
                  <p className="text-xs text-slate-400 mt-1 font-sans">Auditing HTTP requests, SQLi, and XSS fuzzing via Burp Suite.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Profile Spec Box */}
          <div className="lg:col-span-5">
            <div className="bg-[#131c2e] border border-cyan-500/30 rounded-2xl p-6 font-mono text-xs space-y-4 shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2 text-cyan-400">
                  <Terminal className="w-4 h-4" />
                  <span className="font-bold tracking-wider">ANALYST_PROFILE.SYS</span>
                </div>
                <span className="px-2.5 py-1 text-[10px] bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-bold uppercase rounded">
                  {PERSONAL_INFO.status}
                </span>
              </div>

              <div className="space-y-3 text-slate-300">
                <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                  <span className="tracking-wider text-slate-400">NAME:</span>
                  <strong className="text-slate-100 font-semibold">{PERSONAL_INFO.fullName}</strong>
                </div>

                <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                  <span className="tracking-wider text-slate-400">DEGREE:</span>
                  <strong className="text-slate-100 font-semibold">B.E. CSE (Cybersecurity)</strong>
                </div>

                <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                  <span className="tracking-wider text-slate-400">INSTITUTION:</span>
                  <strong className="text-slate-100 font-semibold text-right">Gojan School of Business & Tech</strong>
                </div>

                <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                  <span className="tracking-wider text-slate-400">ACADEMIC CGPA:</span>
                  <strong className="text-emerald-400 font-bold">{PERSONAL_INFO.cgpa} / 10.0</strong>
                </div>

                <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                  <span className="tracking-wider text-slate-400">PRIMARY SKILLS:</span>
                  <strong className="text-slate-100 text-right font-semibold">SOC, SIEM, Web Sec, Forensics</strong>
                </div>

                <div className="flex justify-between py-1.5">
                  <span className="tracking-wider text-slate-400">LOCATION:</span>
                  <strong className="text-slate-100 font-semibold">{PERSONAL_INFO.location}</strong>
                </div>
              </div>

              {/* Status Banner */}
              <div className="p-3 bg-[#0b0f19] border border-cyan-500/40 rounded-xl text-center text-cyan-400 font-bold tracking-wide">
                <UserCheck className="w-4 h-4 inline-block mr-1.5 -mt-0.5 text-emerald-400" />
                <span>Ready for Entry-Level SOC & Security Analyst Roles</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

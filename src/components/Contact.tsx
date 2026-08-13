import React, { useState } from 'react';
import { Mail, Github, Linkedin, Download, Copy, Check, Send, ShieldCheck, ArrowRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ContactProps {
  onOpenResume: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenResume }) => {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Security Analyst Opportunity',
    message: ''
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 border-b border-cyan-500/20 relative overflow-hidden bg-[#0b0f19]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Visual SOC Banner Column */}
          <div className="lg:col-span-5 relative border border-cyan-500/30 rounded-2xl overflow-hidden bg-[#131c2e] flex flex-col justify-between p-8 shadow-2xl">
            <div className="absolute inset-0 opacity-20">
              <img
                src={PERSONAL_INFO.closingImage}
                alt="Hithesh K - SOC Analyst"
                className="w-full h-full object-cover object-[center_20%]"
              />
            </div>
            <div className="relative z-10 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#0b0f19] border border-cyan-500/40 rounded-full font-mono text-xs text-cyan-400 font-semibold tracking-wider">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                <span>OPEN FOR RECRUITMENT</span>
              </div>

              <h3 className="text-3xl font-black font-sans uppercase tracking-tight text-slate-100">
                LET'S SECURE YOUR INFRASTRUCTURE TOGETHER<span className="text-cyan-400">.</span>
              </h3>

              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                I am actively seeking entry-level SOC Analyst, Cybersecurity Specialist, or Security Operations roles. Feel free to reach out directly or schedule an interview.
              </p>
            </div>

            {/* Quick Email Copy Box */}
            <div className="relative z-10 pt-8 space-y-3 font-mono text-xs">
              <div className="p-4 bg-[#0b0f19] border border-cyan-500/30 rounded-xl flex items-center justify-between">
                <span className="text-slate-100 font-bold truncate mr-2">{PERSONAL_INFO.email}</span>
                <button
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 bg-cyan-500 text-slate-950 font-bold uppercase hover:bg-cyan-400 transition-colors flex items-center gap-1 shrink-0 rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'COPIED!' : 'COPY'}</span>
                </button>
              </div>

              <div className="flex gap-2">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 bg-[#0b0f19] border border-cyan-500/20 hover:border-cyan-400 text-slate-400 hover:text-cyan-400 font-bold transition-colors text-center flex items-center justify-center gap-1.5 uppercase tracking-wider rounded-lg"
                >
                  <Linkedin className="w-3.5 h-3.5 text-cyan-400" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 bg-[#0b0f19] border border-cyan-500/20 hover:border-cyan-400 text-slate-400 hover:text-cyan-400 font-bold transition-colors text-center flex items-center justify-center gap-1.5 uppercase tracking-wider rounded-lg"
                >
                  <Github className="w-3.5 h-3.5 text-cyan-400" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Message Form */}
          <div className="lg:col-span-7 bg-[#131c2e] border border-cyan-500/20 rounded-2xl p-8 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center gap-3 font-mono text-xs text-cyan-400 font-bold uppercase tracking-widest mb-3">
                <span className="w-6 h-[2px] bg-cyan-400" />
                <span>05 // INITIATE CONTACT</span>
              </div>
              <h2 className="text-3xl font-black font-sans text-slate-100 uppercase tracking-tight mb-8">
                SEND A DIRECT MESSAGE
              </h2>

              {formSubmitted ? (
                <div className="p-8 bg-[#0b0f19] border border-cyan-500/50 rounded-xl text-center space-y-4 font-mono">
                  <div className="w-12 h-12 bg-cyan-500 text-slate-950 font-bold flex items-center justify-center mx-auto rounded-full shadow-[0_0_20px_rgba(6,182,212,0.4)]">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-black font-sans uppercase text-slate-100">Message Transmitted Successfully!</h4>
                  <p className="text-xs text-slate-300">
                    Thank you for reaching out! I will review your message and respond within 24 hours.
                  </p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="px-5 py-2.5 bg-[#131c2e] border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider hover:border-cyan-400 rounded-lg"
                  >
                    SEND ANOTHER MESSAGE
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 font-mono text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-slate-400 font-bold block uppercase tracking-wider">YOUR NAME:</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe / Recruiter"
                        className="w-full bg-[#0b0f19] border border-cyan-500/30 rounded-lg px-3.5 py-3 text-slate-100 font-medium focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-slate-400 font-bold block uppercase tracking-wider">EMAIL ADDRESS:</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        placeholder="recruiter@company.com"
                        className="w-full bg-[#0b0f19] border border-cyan-500/30 rounded-lg px-3.5 py-3 text-slate-100 font-medium focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-slate-400 font-bold block uppercase tracking-wider">SUBJECT:</label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={e => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-[#0b0f19] border border-cyan-500/30 rounded-lg px-3.5 py-3 text-slate-100 font-medium focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-slate-400 font-bold block uppercase tracking-wider">MESSAGE / INQUIRY:</label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Discussing SOC Analyst hiring opportunity or project collaboration..."
                      className="w-full bg-[#0b0f19] border border-cyan-500/30 rounded-lg p-3.5 text-slate-100 font-medium focus:outline-none focus:border-cyan-400"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-cyan-500 text-slate-950 font-bold uppercase tracking-widest hover:bg-cyan-400 transition-all flex items-center justify-center gap-2 text-xs rounded-lg shadow-[0_0_20px_rgba(6,182,212,0.3)]"
                  >
                    <Send className="w-4 h-4" />
                    <span>TRANSMIT MESSAGE</span>
                  </button>
                </form>
              )}
            </div>

            <div className="pt-6 mt-6 border-t border-slate-800 flex items-center justify-between font-mono text-xs">
              <span className="text-slate-400">Prefer a PDF document?</span>
              <button
                onClick={onOpenResume}
                className="text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1.5 uppercase tracking-wider"
              >
                <Download className="w-3.5 h-3.5" />
                <span>DOWNLOAD RESUME PDF</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

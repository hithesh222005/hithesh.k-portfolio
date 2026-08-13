import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, Play, Sparkles, HelpCircle } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, SKILL_CATEGORIES, EXPERIENCES, CERTIFICATIONS, SAMPLE_LOGS } from '../data/portfolioData';

interface TerminalSimulatorProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandOutput {
  command: string;
  output: React.ReactNode;
}

export const TerminalSimulator: React.FC<TerminalSimulatorProps> = ({ isOpen, onClose }) => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<CommandOutput[]>([
    {
      command: 'welcome',
      output: (
        <div className="space-y-1 text-xs">
          <p className="text-cyan-400 font-bold uppercase tracking-wider">HITHESH.K — INTERACTIVE SECURITY COMMAND LINE [V1.4.0]</p>
          <p className="text-slate-300">Type <span className="text-slate-100 font-bold">help</span> to list available security commands or click a sample trigger below.</p>
        </div>
      )
    }
  ]);
  const [isExpanded, setIsExpanded] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleRunCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim();
    if (!trimmed) return;

    const parts = trimmed.split(' ');
    const mainCmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ');

    let resultNode: React.ReactNode = null;

    switch (mainCmd) {
      case 'help':
        resultNode = (
          <div className="space-y-2 text-xs font-mono">
            <p className="text-cyan-400 font-bold uppercase tracking-wider">AVAILABLE COMMANDS:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-slate-300">
              <div><span className="text-slate-100 font-bold">whoami</span> - Display analyst background</div>
              <div><span className="text-slate-100 font-bold">skills</span> - List SOC & security skill matrix</div>
              <div><span className="text-slate-100 font-bold">projects</span> - Display security projects</div>
              <div><span className="text-slate-100 font-bold">scan &lt;url&gt;</span> - Run web vulnerability scanner</div>
              <div><span className="text-slate-100 font-bold">logs</span> - Parse live authentication log stream</div>
              <div><span className="text-slate-100 font-bold">certs</span> - View verified certifications</div>
              <div><span className="text-slate-100 font-bold">exp</span> - View internship experience history</div>
              <div><span className="text-slate-100 font-bold">clear</span> - Clear terminal buffer</div>
            </div>
          </div>
        );
        break;

      case 'whoami':
        resultNode = (
          <div className="text-xs font-mono text-slate-300 space-y-1">
            <p><span className="text-cyan-400 font-bold">NAME:</span> {PERSONAL_INFO.fullName}</p>
            <p><span className="text-cyan-400 font-bold">DEGREE:</span> {PERSONAL_INFO.degree}</p>
            <p><span className="text-cyan-400 font-bold">INSTITUTION:</span> {PERSONAL_INFO.institution} ({PERSONAL_INFO.academicYears})</p>
            <p><span className="text-emerald-400 font-bold">CGPA:</span> {PERSONAL_INFO.cgpa} / 10</p>
            <p><span className="text-cyan-400 font-bold">TARGET ROLE:</span> Entry-level SOC Analyst / Cybersecurity Specialist</p>
          </div>
        );
        break;

      case 'skills':
        resultNode = (
          <div className="space-y-2 text-xs font-mono">
            {SKILL_CATEGORIES.map(cat => (
              <div key={cat.id}>
                <span className="font-bold text-cyan-400">[{cat.name.toUpperCase()}]:</span>{' '}
                <span className="text-slate-300 font-medium">{cat.skills.join(', ')}</span>
              </div>
            ))}
          </div>
        );
        break;

      case 'projects':
        resultNode = (
          <div className="space-y-3 text-xs font-mono">
            {PROJECTS.map((p, idx) => (
              <div key={p.id} className="p-3 bg-[#131c2e] border border-cyan-500/20 rounded-lg">
                <div className="flex justify-between text-cyan-400 font-bold uppercase">
                  <span>{idx + 1}. {p.title}</span>
                  <span className="text-[10px] text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">{p.category}</span>
                </div>
                <p className="text-slate-300 mt-1 font-sans">{p.description}</p>
                <div className="text-[10px] text-slate-400 mt-1">Tags: {p.tags.join(' | ')}</div>
              </div>
            ))}
          </div>
        );
        break;

      case 'scan': {
        const target = arg || 'http://target-vulnerable-app.local/login';
        resultNode = (
          <div className="space-y-1.5 text-xs font-mono">
            <p className="text-cyan-400 font-bold">&gt; Initializing Web Vulnerability Scan on: <span className="text-slate-100 font-bold">{target}</span></p>
            <p className="text-slate-300">[+] Fuzzing GET parameters with SQLi payload: <code className="text-slate-100 font-bold">admin' OR '1'='1</code></p>
            <p className="text-emerald-400 font-bold">[!] SQL Injection Vulnerability Detected! Endpoint leaks MySQL error trace.</p>
            <p className="text-slate-300">[+] Testing reflected XSS payload: <code className="text-slate-100 font-bold">&lt;script&gt;alert(1)&lt;/script&gt;</code></p>
            <p className="text-cyan-400 font-bold">[!] Reflected XSS vulnerability confirmed in search query parameter.</p>
            <div className="mt-2 p-3 bg-[#131c2e] border border-cyan-500/40 rounded-lg text-[11px]">
              <span className="text-cyan-400 font-bold uppercase tracking-wider">SCAN REPORT GENERATED:</span> Risk Score 8.5/10 (Critical remediation required)
            </div>
          </div>
        );
        break;
      }

      case 'logs':
        resultNode = (
          <div className="space-y-1.5 text-xs font-mono">
            <p className="text-cyan-400 font-bold">&gt; Parsing Authentication Logs for Brute-Force Velocity...</p>
            {SAMPLE_LOGS.map(log => (
              <div key={log.id} className="flex flex-wrap items-center gap-2 text-[11px] border-b border-slate-800 pb-1">
                <span className="text-slate-400">{log.timestamp}</span>
                <span className="text-slate-100 font-semibold">{log.sourceIp}</span>
                <span className={`px-1.5 py-0.5 font-bold uppercase text-[10px] rounded ${
                  log.status === 'BLOCKED' ? 'bg-cyan-500 text-slate-950' :
                  log.status === 'SUSPICIOUS' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                  log.status === 'FAILED' ? 'bg-[#131c2e] text-cyan-400 border border-cyan-500/30' : 'bg-slate-800 text-slate-200'
                }`}>{log.status}</span>
                <span className="text-slate-300">{log.event}</span>
              </div>
            ))}
          </div>
        );
        break;

      case 'certs':
        resultNode = (
          <div className="space-y-2 text-xs font-mono">
            {CERTIFICATIONS.map(c => (
              <div key={c.id} className="text-slate-300">
                <span className="text-emerald-400 font-bold">✓ {c.title.toUpperCase()}</span> — {c.issuer} ({c.date})
              </div>
            ))}
          </div>
        );
        break;

      case 'exp':
        resultNode = (
          <div className="space-y-2 text-xs font-mono">
            {EXPERIENCES.map(e => (
              <div key={e.id} className="text-slate-300">
                <span className="text-slate-100 font-bold uppercase">{e.role}</span> @ {e.company} ({e.period})
                <p className="text-[11px] text-slate-400 font-sans">{e.description}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      default:
        resultNode = (
          <p className="text-xs font-mono text-cyan-400">
            Command not recognized: '<span className="font-bold">{trimmed}</span>'. Type <span className="text-slate-100 font-bold">help</span> for available commands.
          </p>
        );
    }

    setHistory(prev => [...prev, { command: trimmed, output: resultNode }]);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleRunCommand(inputVal);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0b0f19]/80 backdrop-blur-md">
      <div
        className={`w-full bg-[#0b0f19] border border-cyan-500/30 rounded-2xl shadow-2xl flex flex-col transition-all duration-300 overflow-hidden ${
          isExpanded ? 'h-[92vh] max-w-6xl' : 'h-[520px] max-w-3xl'
        }`}
      >
        {/* Terminal Title Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#131c2e] border-b border-cyan-500/20">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-cyan-400 cursor-pointer" onClick={onClose} />
              <span className="w-3 h-3 rounded-full bg-emerald-400" />
              <span className="w-3 h-3 rounded-full bg-slate-600" />
            </div>
            <span className="font-mono text-xs font-bold text-slate-100 ml-2 flex items-center gap-2 uppercase tracking-wider">
              <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
              hithesh_soc_cli@localhost:~
            </span>
          </div>

          <div className="flex items-center gap-2 text-slate-400">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1 hover:text-slate-100 transition-colors"
              title={isExpanded ? 'Restore window size' : 'Expand window'}
            >
              {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="p-1 hover:text-cyan-400 transition-colors"
              title="Close Terminal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Command Triggers */}
        <div className="px-4 py-2.5 bg-[#131c2e]/50 border-b border-slate-800 flex flex-wrap gap-2 text-[11px] font-mono">
          <span className="text-slate-400 flex items-center gap-1 font-semibold uppercase"><HelpCircle className="w-3 h-3 text-cyan-400" /> Quick Commands:</span>
          {['whoami', 'skills', 'projects', 'scan target.com', 'logs', 'certs', 'clear'].map(cmd => (
            <button
              key={cmd}
              onClick={() => handleRunCommand(cmd)}
              className="px-2.5 py-0.5 bg-[#0b0f19] border border-cyan-500/20 hover:border-cyan-400 hover:text-cyan-400 text-slate-200 font-medium uppercase rounded transition-colors"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Command Output Buffer */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 font-mono text-xs">
          {history.map((item, index) => (
            <div key={index} className="space-y-2">
              {item.command !== 'welcome' && (
                <div className="flex items-center gap-2 text-cyan-400 font-bold">
                  <span>root@hithesh:~$</span>
                  <span className="text-slate-100 font-semibold">{item.command}</span>
                </div>
              )}
              <div className="text-slate-200 pl-2 border-l border-slate-800">{item.output}</div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Command Input Field */}
        <div className="p-3 bg-[#131c2e] border-t border-slate-800 flex items-center gap-2 font-mono text-xs">
          <span className="text-cyan-400 font-bold">root@hithesh:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={e => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type 'help' or any command..."
            className="flex-1 bg-transparent text-slate-100 font-medium focus:outline-none placeholder-slate-500"
          />
          <button
            onClick={() => handleRunCommand(inputVal)}
            className="p-1.5 bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400 transition-colors rounded"
            title="Execute"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { X, Play, ShieldAlert, CheckCircle2, AlertTriangle, RefreshCw, Terminal, ExternalLink, FileText, Trash2, FilePlus, ShieldCheck } from 'lucide-react';
import { Project } from '../types';

interface ProjectDemosProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDemos: React.FC<ProjectDemosProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0b0f19]/90 backdrop-blur-md">
      <div className="w-full max-w-4xl max-h-[90vh] bg-[#0b0f19] border border-cyan-500/30 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#131c2e] border-b border-cyan-500/20">
          <div className="flex items-center gap-3 font-mono">
            <div className="p-2 bg-cyan-500 text-slate-950 font-bold rounded-lg shadow-[0_0_10px_rgba(6,182,212,0.4)]">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-cyan-400 font-bold uppercase tracking-widest">{project.category} DEMO</div>
              <h3 className="text-base font-bold uppercase text-slate-100 font-sans tracking-tight">{project.title} — Interactive Sandbox</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-cyan-400 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {project.demoType === 'file-integrity-checker' && <FileIntegrityDemo />}
          {project.demoType === 'vulnerability-scanner' && <VulnScannerDemo />}
          {project.demoType === 'brute-force-detector' && <BruteForceDemo />}
          {project.demoType === 'ai-log-analyzer' && <AiLogDemo />}
          {project.demoType === 'erp-system' && <ErpDemo />}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 bg-[#131c2e] border-t border-slate-800 flex items-center justify-between font-mono text-xs text-slate-400">
          <span className="uppercase font-bold tracking-wider">Interactive Security Sandbox v1.0</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[#0b0f19] border border-cyan-500/20 hover:border-cyan-400 hover:text-cyan-400 text-slate-200 font-bold uppercase tracking-wider rounded-lg transition-colors"
          >
            CLOSE SANDBOX
          </button>
        </div>
      </div>
    </div>
  );
};

/* --- 0. File Integrity Checker Demo Component --- */
interface FileItem {
  path: string;
  baselineHash: string;
  currentHash: string;
  status: 'VERIFIED' | 'MODIFIED' | 'DELETED' | 'CREATED';
}

const INITIAL_FILES: FileItem[] = [
  {
    path: '/etc/shadow',
    baselineHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    currentHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    status: 'VERIFIED'
  },
  {
    path: '/var/www/index.php',
    baselineHash: 'a3f89b1204891104e1019f20102f9011933aa822019918239011293819283910',
    currentHash: 'a3f89b1204891104e1019f20102f9011933aa822019918239011293819283910',
    status: 'VERIFIED'
  },
  {
    path: '/usr/bin/sudo',
    baselineHash: '8f3b2a1e9c8d7f6e5d4c3b2a1f0e9d8c7b6a5f4e3d2c1b0a9f8e7d6c5b4a3f2e',
    currentHash: '8f3b2a1e9c8d7f6e5d4c3b2a1f0e9d8c7b6a5f4e3d2c1b0a9f8e7d6c5b4a3f2e',
    status: 'VERIFIED'
  },
  {
    path: '/var/log/auth.log',
    baselineHash: '1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b',
    currentHash: '1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b',
    status: 'VERIFIED'
  }
];

const FileIntegrityDemo: React.FC = () => {
  const [files, setFiles] = useState<FileItem[]>(INITIAL_FILES);
  const [scanning, setScanning] = useState(false);
  const [alertMessage, setAlertMessage] = useState<string | null>(null);

  const handleRunScan = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
    }, 800);
  };

  const handleSimulateModify = () => {
    setFiles(prev =>
      prev.map(f =>
        f.path === '/var/www/index.php'
          ? {
              ...f,
              currentHash: '9e12c478201a9238410985c01928410298304918201928301928301928301928',
              status: 'MODIFIED'
            }
          : f
      )
    );
    setAlertMessage('CRITICAL: SHA-256 Checksum mismatch on /var/www/index.php! File contents modified (Possible webshell injected).');
  };

  const handleSimulateDelete = () => {
    setFiles(prev =>
      prev.map(f =>
        f.path === '/var/log/auth.log'
          ? {
              ...f,
              currentHash: '[FILE_NOT_FOUND]',
              status: 'DELETED'
            }
          : f
      )
    );
    setAlertMessage('WARNING: Monitored file /var/log/auth.log was DELETED! System audit logs removed.');
  };

  const handleSimulateCreate = () => {
    if (files.some(f => f.path === '/tmp/rootkit_backdoor.sh')) return;
    setFiles(prev => [
      ...prev,
      {
        path: '/tmp/rootkit_backdoor.sh',
        baselineHash: '[NO_BASELINE]',
        currentHash: '7c9a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a',
        status: 'CREATED'
      }
    ]);
    setAlertMessage('ALERT: Unauthorized file /tmp/rootkit_backdoor.sh CREATED in target folder!');
  };

  const handleReset = () => {
    setFiles(INITIAL_FILES);
    setAlertMessage(null);
  };

  const modifiedCount = files.filter(f => f.status === 'MODIFIED').length;
  const deletedCount = files.filter(f => f.status === 'DELETED').length;
  const createdCount = files.filter(f => f.status === 'CREATED').length;
  const isDirty = modifiedCount > 0 || deletedCount > 0 || createdCount > 0;

  return (
    <div className="space-y-5 font-mono text-xs">
      {/* Simulation Controls Header */}
      <div className="p-5 bg-[#131c2e] border border-cyan-500/30 rounded-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Cryptographic SHA-256 File Integrity Monitor
            </div>
            <p className="text-slate-400 text-[11px] mt-0.5">
              Simulate file system events: detect unauthorized modifications, deletions, and new files.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleRunScan}
              disabled={scanning}
              className="px-3.5 py-2 bg-cyan-500 text-slate-950 font-bold uppercase tracking-wider hover:bg-cyan-400 transition-colors flex items-center gap-1.5 rounded-lg disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${scanning ? 'animate-spin' : ''}`} />
              <span>{scanning ? 'SCANNING...' : 'RE-SCAN HASHES'}</span>
            </button>
            <button
              onClick={handleReset}
              className="px-3 py-2 bg-[#0b0f19] border border-slate-700 hover:border-cyan-400 text-slate-300 font-bold uppercase tracking-wider rounded-lg transition-colors"
            >
              RESET BASELINE
            </button>
          </div>
        </div>

        {/* Action Triggers */}
        <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-2">
          <span className="text-slate-400 text-[11px] font-bold uppercase mr-1">SIMULATE THREAT EVENTS:</span>
          <button
            onClick={handleSimulateModify}
            className="px-3 py-1.5 bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 font-bold uppercase rounded-lg transition-all flex items-center gap-1"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>MODIFY / TAMPER FILE</span>
          </button>
          <button
            onClick={handleSimulateDelete}
            className="px-3 py-1.5 bg-rose-500/20 text-rose-300 border border-rose-500/40 hover:bg-rose-500/30 font-bold uppercase rounded-lg transition-all flex items-center gap-1"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>DELETE FILE</span>
          </button>
          <button
            onClick={handleSimulateCreate}
            className="px-3 py-1.5 bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30 font-bold uppercase rounded-lg transition-all flex items-center gap-1"
          >
            <FilePlus className="w-3.5 h-3.5" />
            <span>UNAUTHORIZED CREATION</span>
          </button>
        </div>
      </div>

      {/* Alert Banner */}
      {alertMessage && (
        <div className="p-4 bg-rose-500/10 border border-rose-500/40 rounded-xl text-rose-300 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 shrink-0 text-rose-400 mt-0.5" />
          <div>
            <div className="font-bold uppercase tracking-wider">Integrity Violation Triggered</div>
            <p className="text-[11px] text-slate-200 mt-0.5">{alertMessage}</p>
          </div>
        </div>
      )}

      {/* Monitored File Table */}
      <div className="bg-[#131c2e] border border-cyan-500/20 rounded-xl overflow-hidden">
        <div className="px-4 py-3 bg-[#0b0f19] border-b border-cyan-500/20 flex items-center justify-between font-bold text-slate-300 uppercase text-[11px]">
          <span>TRACKED SYSTEM FILE PATH</span>
          <div className="flex items-center gap-4">
            <span>STATUS</span>
            <span>SHA-256 CHECKSUM</span>
          </div>
        </div>

        <div className="divide-y divide-slate-800/80">
          {files.map(file => (
            <div key={file.path} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-800/30 transition-colors">
              <div className="space-y-1">
                <div className="font-bold text-slate-100 flex items-center gap-2">
                  <span>{file.path}</span>
                  {file.status === 'VERIFIED' && <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/30 font-bold">MATCHED</span>}
                  {file.status === 'MODIFIED' && <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30 font-bold animate-pulse">MODIFIED / TAMPERED</span>}
                  {file.status === 'DELETED' && <span className="text-[10px] bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded border border-rose-500/30 font-bold">DELETED / MISSING</span>}
                  {file.status === 'CREATED' && <span className="text-[10px] bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded border border-cyan-500/30 font-bold">UNAUTHORIZED FILE</span>}
                </div>
                <div className="text-[10px] text-slate-400 font-mono">
                  BASELINE HASH: <span className="text-slate-300">{file.baselineHash.substring(0, 32)}...</span>
                </div>
              </div>

              <div className="text-[10px] font-mono sm:text-right">
                <div className="text-slate-400">CURRENT HASH:</div>
                <div className={`font-bold ${
                  file.status === 'VERIFIED' ? 'text-emerald-400' :
                  file.status === 'MODIFIED' ? 'text-amber-300' :
                  file.status === 'DELETED' ? 'text-rose-400' : 'text-cyan-300'
                }`}>
                  {file.currentHash.length > 32 ? file.currentHash.substring(0, 32) + '...' : file.currentHash}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* --- 1. Web Vulnerability Scanner Demo Component --- */
const VulnScannerDemo: React.FC = () => {
  const [targetUrl, setTargetUrl] = useState('http://vulnerable-test-app.local/login.php?user=admin');
  const [scanning, setScanning] = useState(false);
  const [completed, setCompleted] = useState(false);

  const sampleTargets = [
    'http://vulnerable-test-app.local/login.php?user=admin',
    'http://vulnerable-test-app.local/search.php?q=security',
    'http://secure-corporate-portal.local/api/v1/profile'
  ];

  const handleRunScan = () => {
    setScanning(true);
    setCompleted(false);
    setTimeout(() => {
      setScanning(false);
      setCompleted(true);
    }, 1500);
  };

  return (
    <div className="space-y-5 font-mono text-xs">
      <div className="p-5 bg-[#131c2e] border border-cyan-500/20 rounded-xl space-y-3">
        <label className="text-cyan-400 font-bold uppercase tracking-wider block">1. Select or Enter Target Endpoint:</label>
        <div className="flex gap-2">
          <input
            type="text"
            value={targetUrl}
            onChange={e => setTargetUrl(e.target.value)}
            className="flex-1 bg-[#0b0f19] border border-cyan-500/30 px-3.5 py-2 text-slate-100 font-medium rounded-lg focus:outline-none focus:border-cyan-400"
          />
          <button
            onClick={handleRunScan}
            disabled={scanning}
            className="px-6 py-2 bg-cyan-500 text-slate-950 font-bold uppercase tracking-wider hover:bg-cyan-400 transition-colors flex items-center gap-2 rounded-lg disabled:opacity-50 shadow-[0_0_15px_rgba(6,182,212,0.3)]"
          >
            {scanning ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-current" />}
            <span>{scanning ? 'SCANNING...' : 'START SCAN'}</span>
          </button>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-slate-400">
          <span>Preset Examples:</span>
          {sampleTargets.map((t, i) => (
            <button
              key={i}
              onClick={() => setTargetUrl(t)}
              className="text-slate-200 hover:text-cyan-400 underline truncate max-w-[200px]"
            >
              Preset #{i + 1}
            </button>
          ))}
        </div>
      </div>

      {scanning && (
        <div className="p-6 bg-[#131c2e] border border-cyan-500/30 rounded-xl text-center space-y-3">
          <RefreshCw className="w-8 h-8 text-cyan-400 animate-spin mx-auto" />
          <p className="text-slate-100 font-bold uppercase tracking-wider">Injecting Fuzz Payloads &amp; Parsing HTTP Signatures...</p>
          <div className="w-full bg-[#0b0f19] h-2 overflow-hidden border border-slate-800 rounded">
            <div className="bg-cyan-400 h-full w-2/3 animate-pulse" />
          </div>
        </div>
      )}

      {completed && (
        <div className="space-y-4">
          <div className="p-5 bg-[#131c2e] border border-cyan-500/40 rounded-xl space-y-3">
            <div className="flex items-center justify-between text-cyan-400 font-bold text-sm uppercase tracking-wider">
              <span className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-emerald-400" />
                Vulnerabilities Detected in Target URL
              </span>
              <span className="bg-emerald-500/20 text-emerald-300 px-2.5 py-0.5 rounded border border-emerald-500/30 text-xs">RISK SCORE: 8.8 / 10</span>
            </div>

            <div className="space-y-3 pt-2">
              <div className="p-4 bg-[#0b0f19] border border-cyan-500/20 rounded-lg">
                <div className="text-cyan-400 font-bold uppercase tracking-wider">Vulnerability #1: SQL Injection (SQLi)</div>
                <div className="text-slate-300 mt-1">Payload Tested: <code className="text-slate-100 font-bold">admin' UNION SELECT 1,@@version,3--</code></div>
                <div className="text-slate-300 mt-1">Result: Leaked MySQL Database Version <span className="text-emerald-400 font-bold">8.0.32-Ubuntu</span> in HTTP response body.</div>
                <div className="text-cyan-400 text-[11px] font-semibold mt-2 uppercase tracking-wider">Remediation: Use prepared statements &amp; parameterized SQL queries.</div>
              </div>

              <div className="p-4 bg-[#0b0f19] border border-cyan-500/20 rounded-lg">
                <div className="text-slate-100 font-bold uppercase tracking-wider">Vulnerability #2: Reflected Cross-Site Scripting (XSS)</div>
                <div className="text-slate-300 mt-1">Payload Tested: <code className="text-slate-100 font-bold">&lt;script&gt;alert(document.cookie)&lt;/script&gt;</code></div>
                <div className="text-slate-300 mt-1">Result: Parameter value reflected verbatim without HTML entity escaping.</div>
                <div className="text-cyan-400 text-[11px] font-semibold mt-2 uppercase tracking-wider">Remediation: Sanitize and html-encode all GET/POST parameter outputs.</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* --- 2. Brute Force Attack Detector Demo Component --- */
const BruteForceDemo: React.FC = () => {
  const [logs, setLogs] = useState<string[]>([
    '[05:52:01] INFO: Listening on auth.log buffer...',
    '[05:52:10] LOGIN_ATTEMPT: IP 185.220.101.5 user "root" -> FAILED',
    '[05:52:11] LOGIN_ATTEMPT: IP 185.220.101.5 user "root" -> FAILED',
    '[05:52:12] LOGIN_ATTEMPT: IP 185.220.101.5 user "admin" -> FAILED'
  ]);
  const [triggeredAlert, setTriggeredAlert] = useState(false);

  const handleSimulateBurst = () => {
    setLogs(prev => [
      ...prev,
      '[05:52:13] LOGIN_ATTEMPT: IP 185.220.101.5 user "admin" -> FAILED',
      '[05:52:14] LOGIN_ATTEMPT: IP 185.220.101.5 user "administrator" -> FAILED',
      '[05:52:14] LOGIN_ATTEMPT: IP 185.220.101.5 user "user1" -> FAILED',
      '[05:52:15] VELOCITY_ALERT: IP 185.220.101.5 exceeded threshold (6 failed attempts in 5s)',
      '[05:52:15] ACTION_TAKEN: Executing automatic firewall rule: iptables -A INPUT -s 185.220.101.5 -j DROP'
    ]);
    setTriggeredAlert(true);
  };

  return (
    <div className="space-y-4 font-mono text-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-[#131c2e] border border-cyan-500/20 rounded-xl gap-3">
        <div>
          <div className="text-cyan-400 font-bold uppercase tracking-wider">Authentication Log Velocity Monitor</div>
          <p className="text-slate-400 text-[11px] mt-0.5">Threshold Rule: &gt;5 failed logins within 10 seconds from single source IP.</p>
        </div>
        <button
          onClick={handleSimulateBurst}
          className="px-5 py-2.5 bg-cyan-500 text-slate-950 font-bold uppercase tracking-wider hover:bg-cyan-400 transition-colors flex items-center gap-2 shrink-0 rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.3)]"
        >
          <ShieldAlert className="w-4 h-4" />
          <span>SIMULATE BRUTE FORCE</span>
        </button>
      </div>

      <div className="p-4 bg-[#0b0f19] border border-cyan-500/20 rounded-xl h-64 overflow-y-auto space-y-1.5">
        {logs.map((log, idx) => (
          <div
            key={idx}
            className={`${
              log.includes('ACTION_TAKEN') ? 'text-cyan-400 font-bold bg-cyan-500/10 p-1.5 rounded border border-cyan-500/30' :
              log.includes('VELOCITY_ALERT') ? 'text-slate-100 font-bold' : 'text-slate-400'
            }`}
          >
            {log}
          </div>
        ))}
      </div>

      {triggeredAlert && (
        <div className="p-4 bg-[#131c2e] border border-cyan-500/40 rounded-xl text-cyan-400 flex items-center gap-3 font-mono">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <div>
            <strong className="uppercase font-bold tracking-wider">Brute-Force Threat Mitigated Successfully!</strong>
            <p className="text-[11px] text-slate-300 mt-0.5">SIEM rule triggered auto-containment protocol and logged incident to SIEM ticket queue.</p>
          </div>
        </div>
      )}
    </div>
  );
};

/* --- 3. AI Log Analyzer Demo Component --- */
const AiLogDemo: React.FC = () => {
  const [logPayload, setLogPayload] = useState('192.168.1.100 - - [12/Aug/2026:05:52:12] "GET /index.php?page=../../../../etc/passwd HTTP/1.1" 200 4096');
  const [analyzed, setAnalyzed] = useState(false);

  return (
    <div className="space-y-4 font-mono text-xs">
      <div className="p-4 bg-[#131c2e] border border-cyan-500/20 rounded-xl space-y-2">
        <label className="text-cyan-400 font-bold uppercase tracking-wider block">Raw Web Server Log Line:</label>
        <textarea
          value={logPayload}
          onChange={e => setLogPayload(e.target.value)}
          rows={3}
          className="w-full bg-[#0b0f19] border border-cyan-500/30 p-3 text-slate-100 font-medium rounded-lg focus:outline-none focus:border-cyan-400"
        />
        <button
          onClick={() => setAnalyzed(true)}
          className="px-5 py-2.5 bg-cyan-500 text-slate-950 font-bold uppercase tracking-wider hover:bg-cyan-400 transition-colors rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.3)]"
        >
          RUN AI THREAT CLASSIFIER
        </button>
      </div>

      {analyzed && (
        <div className="p-5 bg-[#131c2e] border border-cyan-500/40 rounded-xl space-y-3">
          <div className="text-cyan-400 font-bold flex items-center gap-2 text-sm uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4 text-emerald-400" />
            AI Classification Result: Path Traversal Attack (Confidence: 98.2%)
          </div>
          <p className="text-slate-300">Vector Analysis: Detected multiple relative directory traversal sequences (`../../../../etc/passwd`) targeting system files.</p>
          <div className="text-slate-100 font-bold text-[11px] pt-2 border-t border-slate-800 uppercase tracking-wider">
            Recommended Action: Block source IP and enforce strict file path sanitization in PHP handler.
          </div>
        </div>
      )}
    </div>
  );
};

/* --- 4. ERP System Demo Component --- */
const ErpDemo: React.FC = () => {
  return (
    <div className="space-y-5 font-mono text-xs text-slate-300">
      <div className="p-4 bg-[#131c2e] border border-cyan-500/30 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="text-slate-100 uppercase font-bold tracking-wider">LIVE DEPLOYED ERP SYSTEM MODEL</div>
          <p className="text-slate-400 text-[11px] mt-0.5">Hosted live on Netlify with student, faculty &amp; admin roles.</p>
        </div>
        <a
          href="https://gojan-erp-demomodel.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2.5 bg-emerald-500 text-slate-950 font-bold uppercase tracking-wider hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2 rounded-lg shrink-0 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
        >
          <ExternalLink className="w-4 h-4" />
          <span>OPEN LIVE ERP MODEL</span>
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-5 bg-[#131c2e] border border-cyan-500/20 rounded-xl space-y-2">
          <div className="text-cyan-400 font-bold uppercase tracking-wider">Admin &amp; Faculty Modules</div>
          <p>Role-based access control, grade submissions, attendance tracking, and faculty workload assignment portal.</p>
        </div>
        <div className="p-5 bg-[#131c2e] border border-cyan-500/20 rounded-xl space-y-2">
          <div className="text-slate-100 font-bold uppercase tracking-wider">Student Mobile &amp; Web View</div>
          <p>React Native mobile client allowing students to track attendance metrics, timetable, and exam schedules.</p>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { ShieldAlert, AlertTriangle, CheckCircle2, Play, Terminal, Lock, FileSearch, RefreshCw, Zap, Server, Activity, ArrowRight } from 'lucide-react';

interface IncidentAlert {
  id: string;
  title: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  category: string;
  sourceIp: string;
  targetHost: string;
  timestamp: string;
  rawLog: string;
  recommendedAction: string;
  playbookSteps: string[];
}

const INCIDENTS: IncidentAlert[] = [
  {
    id: 'INC-2026-9041',
    title: 'Suspicious PowerShell Encoded Payload Execution',
    severity: 'CRITICAL',
    category: 'ENDPOINT / EDR',
    sourceIp: '10.0.4.112',
    targetHost: 'WORKSTATION-FINANCE-04',
    timestamp: '2026-08-12 08:42:19 UTC',
    rawLog: `Process: powershell.exe -e JABjAD0ATgBlAHcALQBPAGIAagBlAGMAdAAgAE4AZQB0AC4AVwBlAGIAQwBsAGkAZQBuAHQA...
ParentPID: 4108 (excel.exe) -> Command: cmd.exe /c powershell -EncodedCommand ...
Action Taken: Sysmon Event ID 1 (Process Creation) flagged by EDR rule [WIN_OBFUSCATED_PS]`,
    recommendedAction: 'Isolate Host from Local Subnet & Terminate PID 4108',
    playbookSteps: [
      '1. Isolate WORKSTATION-FINANCE-04 via EDR agent',
      '2. Dump RAM memory artifact for volatile analysis',
      '3. Revoke Kerberos TGT & Active Directory session tokens',
      '4. Block command & control domain on edge firewall'
    ]
  },
  {
    id: 'INC-2026-4102',
    title: 'SSH Brute-Force Password Spray Breach Attempt',
    severity: 'HIGH',
    category: 'NETWORK / AUTH',
    sourceIp: '185.220.101.5',
    targetHost: 'SRV-SSH-GATEWAY-01',
    timestamp: '2026-08-12 08:51:02 UTC',
    rawLog: `Aug 12 08:51:02 SRV-SSH-GATEWAY sshd[19021]: Failed password for invalid user admin from 185.220.101.5 port 49120 ssh2
Aug 12 08:51:03 SRV-SSH-GATEWAY sshd[19024]: Failed password for root from 185.220.101.5 port 49122 ssh2
Aug 12 08:51:04 SRV-SSH-GATEWAY sshd[19029]: Failed password for devops from 185.220.101.5 port 49124 ssh2
Alert: >40 login attempts in 10s from single external IP. Fail2ban trigger armed.`,
    recommendedAction: 'Block Source IP on Perimeter Firewall & Enforce Fail2Ban',
    playbookSteps: [
      '1. Append 185.220.101.5 to iptables DROP rule chain',
      '2. Query Threat Intel feeds (VirusTotal / AbuseIPDB) for IP reputation score',
      '3. Verify if any successful authentication events occurred post-threshold',
      '4. Enforce mandatory 2FA on target gateway accounts'
    ]
  },
  {
    id: 'INC-2026-7023',
    title: 'File Integrity Mismatch — Web Shell Injection Alert',
    severity: 'CRITICAL',
    category: 'APPLICATION / FIM',
    sourceIp: '203.0.113.88',
    targetHost: 'WEB-PROD-CLUSTER-02',
    timestamp: '2026-08-12 09:02:11 UTC',
    rawLog: `FIM Daemon: Hash drift detected on /var/www/html/uploads/cmd.php
Baseline SHA-256: [NOT_FOUND] (NEW FILE CREATION)
Current SHA-256: 7c9a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a
HTTP Request Payload: POST /uploads/cmd.php?c=whoami;cat+/etc/passwd HTTP/1.1`,
    recommendedAction: 'Quarantine Web Shell & Block Remote Source IP',
    playbookSteps: [
      '1. Delete /var/www/html/uploads/cmd.php from production server',
      '2. Restrict directory permissions: disable execution in /uploads',
      '3. Inspect Web Application Firewall (WAF) logs for file upload vulnerability',
      '4. Patch file upload MIME type validation module'
    ]
  }
];

export const SocTriagePlaybook: React.FC = () => {
  const [activeAlert, setActiveAlert] = useState<IncidentAlert>(INCIDENTS[0]);
  const [actionExecuted, setActionExecuted] = useState<boolean>(false);
  const [statusLog, setStatusLog] = useState<string[]>([]);

  const handleExecutePlaybook = () => {
    setActionExecuted(true);
    setStatusLog([
      `[${new Date().toLocaleTimeString()}] INITIATING SOC RESPONSE FOR ${activeAlert.id}...`,
      `[${new Date().toLocaleTimeString()}] EXECUTING: ${activeAlert.recommendedAction}`,
      `[${new Date().toLocaleTimeString()}] STEP 1: ${activeAlert.playbookSteps[0]} - COMPLETED [200 OK]`,
      `[${new Date().toLocaleTimeString()}] STEP 2: ${activeAlert.playbookSteps[1]} - COMPLETED [200 OK]`,
      `[${new Date().toLocaleTimeString()}] STEP 3: ${activeAlert.playbookSteps[2]} - COMPLETED [200 OK]`,
      `[${new Date().toLocaleTimeString()}] STEP 4: ${activeAlert.playbookSteps[3]} - COMPLETED [200 OK]`,
      `[${new Date().toLocaleTimeString()}] INCIDENT CONTAINED & LOGGED IN SIEM ARCHIVE.`
    ]);
  };

  const handleSelectAlert = (alert: IncidentAlert) => {
    setActiveAlert(alert);
    setActionExecuted(false);
    setStatusLog([]);
  };

  return (
    <div className="w-full bg-[#131c2e] border border-cyan-500/30 rounded-2xl p-6 sm:p-8 shadow-2xl relative font-mono">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-widest mb-1">
            <Zap className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span>INTERACTIVE SOC INCIDENT TRIAGE &amp; PLAYBOOK ENGINE</span>
          </div>
          <h3 className="text-2xl font-black text-slate-100 font-sans uppercase">
            LIVE SIEM THREAT INVESTIGATION <span className="text-cyan-400">&amp; CONTAINMENT</span>
          </h3>
        </div>

        <div className="px-3.5 py-1.5 bg-[#0b0f19] border border-cyan-500/30 rounded-full text-xs font-bold text-emerald-400 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>PLAYBOOK STATUS: ACTIVE</span>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6">
        {/* Left Column: Alerts List */}
        <div className="lg:col-span-5 space-y-3">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-cyan-400" />
            <span>SIEM QUEUE (SELECT TICKET TO INVESTIGATE):</span>
          </div>

          <div className="space-y-3">
            {INCIDENTS.map(inc => (
              <button
                key={inc.id}
                onClick={() => handleSelectAlert(inc)}
                className={`w-full p-4 rounded-xl text-left transition-all border ${
                  activeAlert.id === inc.id
                    ? 'bg-[#0b0f19] border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.25)]'
                    : 'bg-[#0b0f19]/60 border-slate-800 hover:border-cyan-500/40 hover:bg-[#0b0f19]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold text-cyan-400">{inc.id}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    inc.severity === 'CRITICAL' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40' :
                    'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  }`}>
                    {inc.severity}
                  </span>
                </div>
                <div className="font-bold text-slate-100 text-xs font-sans mb-1">{inc.title}</div>
                <div className="text-[10px] text-slate-400 flex items-center justify-between">
                  <span>TARGET: {inc.targetHost}</span>
                  <span>{inc.category}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Investigation & Playbook Execution */}
        <div className="lg:col-span-7 bg-[#0b0f19] border border-cyan-500/20 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-xs text-slate-400 uppercase font-bold">CURRENTLY INVESTIGATING:</span>
                <div className="text-sm font-bold text-slate-100 font-sans mt-0.5">{activeAlert.title}</div>
              </div>
              <span className="text-xs text-cyan-400 font-bold">{activeAlert.timestamp}</span>
            </div>

            {/* Raw Log Artifact Box */}
            <div className="p-3.5 bg-[#131c2e] border border-slate-800 rounded-lg text-[11px] text-slate-300 space-y-1">
              <div className="text-[10px] text-cyan-400 font-bold uppercase flex items-center gap-1">
                <Terminal className="w-3.5 h-3.5" /> RAW SYSLOG / EDR TELEMETRY ARTIFACT:
              </div>
              <pre className="whitespace-pre-wrap font-mono text-[11px] text-slate-200 overflow-x-auto p-2 bg-[#0b0f19] rounded border border-slate-800/80">
                {activeAlert.rawLog}
              </pre>
            </div>

            {/* SANS/NIST Incident Response Steps */}
            <div className="space-y-2 text-xs">
              <div className="text-slate-300 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <FileSearch className="w-4 h-4 text-cyan-400" />
                AUTOMATED RESPONSE PLAYBOOK STEPS:
              </div>
              <div className="space-y-1.5 pl-2 text-[11px]">
                {activeAlert.playbookSteps.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-slate-300">
                    <span className="text-cyan-400 font-bold">•</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Action Trigger / Status Output */}
          <div className="pt-4 border-t border-slate-800 space-y-3">
            {!actionExecuted ? (
              <button
                onClick={handleExecutePlaybook}
                className="w-full py-3 bg-cyan-500 text-slate-950 font-bold uppercase tracking-widest hover:bg-cyan-400 transition-all flex items-center justify-center gap-2 rounded-lg shadow-[0_0_20px_rgba(6,182,212,0.3)] text-xs"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>EXECUTE AUTOMATED CONTAINMENT PLAYBOOK</span>
              </button>
            ) : (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase">
                  <CheckCircle2 className="w-4 h-4" />
                  CONTAINMENT PLAYBOOK EXECUTED SUCCESSFULLY
                </div>
                <div className="space-y-1 text-[10px] text-slate-300 font-mono bg-[#0b0f19] p-2.5 rounded border border-slate-800">
                  {statusLog.map((log, i) => (
                    <div key={i} className={i === statusLog.length - 1 ? 'text-emerald-400 font-bold' : 'text-slate-400'}>
                      {log}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

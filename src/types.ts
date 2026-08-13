export interface SkillCategory {
  id: string;
  name: string;
  color: string;
  description: string;
  skills: string[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  tags: string[];
  metrics?: string;
  demoType: 'vulnerability-scanner' | 'brute-force-detector' | 'ai-log-analyzer' | 'erp-system' | 'file-integrity-checker';
  githubUrl?: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  keyTakeaways: string[];
  location: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  badgeColor?: string;
  skillsVerified: string[];
}

export interface TerminalCommand {
  cmd: string;
  description: string;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  sourceIp: string;
  user: string;
  status: 'SUCCESS' | 'FAILED' | 'SUSPICIOUS' | 'BLOCKED';
  event: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
}

export interface ScanResult {
  targetUrl: string;
  timestamp: string;
  vulnerabilitiesFound: {
    type: 'SQL Injection' | 'XSS (Reflected)' | 'Missing Security Headers' | 'Outdated TLS';
    severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'INFO';
    endpoint: string;
    payloadUsed: string;
    remediation: string;
  }[];
  riskScore: number;
}

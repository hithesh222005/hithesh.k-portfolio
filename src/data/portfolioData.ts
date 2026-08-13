import { SkillCategory, Project, ExperienceItem, Certification, LogEntry } from '../types';
import hitheshPortrait from '../assets/images/hithesh-portrait.png';

export const PERSONAL_INFO = {
  name: 'HITHESH.K',
  fullName: 'Hithesh K',
  title: 'Cybersecurity / SOC Analyst Track',
  degree: 'B.E. Computer Science & Engineering (Cybersecurity)',
  institution: 'Gojan School of Business and Technology',
  location: 'Chennai, Tamil Nadu, India',
  academicYears: '2023 – 2027',
  cgpa: '8.21',
  email: 'k.hithesh2211@gmail.com',
  github: 'https://github.com/hithesh222005',
  githubUsername: 'hithesh222005',
  linkedin: 'https://linkedin.com/in/hithesh-k-132b99359',
  linkedinHandle: 'Hithesh K',
  status: 'OPEN_TO_WORK',
  bio: 'Computer Science & Engineering student specializing in Cybersecurity — hands-on across SOC monitoring, web application security, and network defense. Currently building toward an entry-level Cybersecurity / SOC Analyst role.',
  heroImage: hitheshPortrait,
  closingImage: hitheshPortrait,
  stats: {
    internships: 3,
    projects: 5,
    certifications: 4,
    cgpa: 8.21,
  }
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'soc',
    name: 'SOC & BLUE TEAM',
    color: '#06B6D4',
    description: 'Security operations, SIEM log aggregation, incident detection and event monitoring.',
    skills: ['Splunk', 'Wazuh', 'SIEM', 'Log Analysis', 'Incident Detection', 'Threat Triage']
  },
  {
    id: 'web-sec',
    name: 'WEB SECURITY',
    color: '#10B981',
    description: 'Web vulnerability assessment, penetration testing fundamentals, and payload identification.',
    skills: ['Burp Suite', 'SQL Injection (SQLi)', 'Cross-Site Scripting (XSS)', 'OWASP Top 10', 'Vulnerability Assessment']
  },
  {
    id: 'network-sec',
    name: 'NETWORK SECURITY',
    color: '#3B82F6',
    description: 'Network traffic analysis, packet inspection, and active network reconnaissance.',
    skills: ['Nmap', 'Wireshark', 'OSI Model', 'TCP/IP Fundamentals', 'Network Defense']
  },
  {
    id: 'forensics',
    name: 'FORENSICS & OSINT',
    color: '#8B5CF6',
    description: 'Digital investigation procedures, disk analysis, and threat intelligence gathering.',
    skills: ['Autopsy', 'Digital Forensics', 'OSINT', 'Evidence Handling']
  },
  {
    id: 'systems',
    name: 'SYSTEMS & DATA',
    color: '#38BDF8',
    description: 'Operating environment administration, virtual lab setup, and database querying.',
    skills: ['Windows Administration', 'Ubuntu Linux', 'VMware Workstation', 'SQL Server', 'Python Scripting']
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'file-integrity-checker',
    title: 'File Integrity Checker',
    category: 'SECURITY / INTEGRITY MONITORING',
    description: 'A cryptographic hashing tool that detects unauthorized file modifications, tampered system binaries, and checksum drift in real time.',
    longDescription: 'Engineered an automated file verification utility in Python that generates and compares SHA-256 baseline hashes across targeted file trees to instantly alert on unauthorized modifications or integrity breaches.',
    tags: ['Python', 'SHA-256', 'Cryptographic Hashing', 'File Integrity Monitoring', 'Checksum Verification'],
    metrics: 'Detects byte-level file modifications instantly',
    demoType: 'file-integrity-checker',
    githubUrl: 'https://github.com/hithesh222005/file-integrity-checker'
  },
  {
    id: 'web-vuln-scanner',
    title: 'Web Vulnerability Scanner',
    category: 'WEB SECURITY',
    description: 'An automated security scanner that analyzes target web endpoints for SQL Injection (SQLi) and Cross-Site Scripting (XSS) risks.',
    longDescription: 'Engineered a lightweight vulnerability detection engine in Python that parses web parameters, injects sanitized fuzz payloads, evaluates response signatures for database error leaks, and flags unescaped reflected script blocks.',
    tags: ['Python', 'SQLi Detection', 'XSS Fuzzer', 'Security Reporting', 'HTTP Parser'],
    metrics: 'Scans endpoints in <2.4s with low false-positive rate',
    demoType: 'vulnerability-scanner',
    githubUrl: 'https://github.com/hithesh222005/web-scanner'
  },
  {
    id: 'brute-force-detector',
    title: 'Python Brute-Force Detection Engine',
    category: 'LOG ANALYSIS / THREAT DETECTION',
    description: 'Python security tool that monitors login attempts, detects brute-force attacks exceeding 3 failed attempts, and generates instant threat notifications.',
    longDescription: 'Developed an automated Python security script that ingests authentication log streams in real-time. When a source IP or user account triggers more than 3 failed login attempts within a designated time window, the system automatically classifies the threat velocity and generates instant alert notifications for SOC containment.',
    tags: ['Python', 'Log Analysis', 'Brute-Force Detection', 'Threshold Alerting', 'Threat Notification', 'SOC Scripting'],
    metrics: 'Generates instant security alert on >3 failed login attempts',
    demoType: 'brute-force-detector',
    githubUrl: 'https://github.com/hithesh222005'
  },
  {
    id: 'forged-certification-validation',
    title: 'Forged Certification Validation',
    category: 'DIGITAL FORENSICS / SECURITY',
    description: 'Digital certificate and document verification tool designed to detect forged or tampered academic credentials using digital signatures.',
    longDescription: 'Developed a verification engine that analyzes certificate metadata, validates digital signature hashes, and cross-references issuer credentials to prevent fraudulent diploma and certificate proliferation.',
    tags: ['Python', 'Digital Forensics', 'Certificate Validation', 'Hash Verification', 'Anti-Forgery'],
    metrics: 'Validates credential authenticity and flags tampered documents',
    demoType: 'ai-log-analyzer',
    githubUrl: 'https://github.com/hithesh222005/forged-certification-validation'
  },
  {
    id: 'erp-system',
    title: 'Full-Stack ERP System Model',
    category: 'FULL-STACK DEVELOPMENT',
    description: 'Comprehensive academic and institutional management platform built for schools and colleges with role-based access control.',
    longDescription: 'Built an end-to-end management platform handling student attendance records, faculty workloads, grading systems, and administrative reports. Live demo model deployed on Netlify.',
    tags: ['React', 'React Native', 'SQL Server', 'Role-Based Access', 'Netlify Deployed'],
    metrics: 'Live deployment model instance',
    demoType: 'erp-system',
    githubUrl: 'https://github.com/hithesh222005',
    liveUrl: 'https://gojan-erp-demomodel.netlify.app/'
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'SOC Analyst Intern',
    company: 'Nalaemton Infotech',
    period: 'FEB – MAY 2026',
    location: 'Chennai, India',
    description: 'Monitored real-time security events and analyzed multi-source system logs for anomalous indicators of compromise (IOCs).',
    keyTakeaways: [
      'Monitored SIEM dashboards and correlated event logs across endpoint and network sources.',
      'Triaged security alerts, reducing alert noise and escalating critical suspicious activities.',
      'Documented incident response workflows and threat detection reports.'
    ]
  },
  {
    id: 'exp-2',
    role: 'Cyber Forensics Intern',
    company: 'Cyber Sanskar',
    period: 'AUG – NOV 2025',
    location: 'Remote',
    description: 'Gained hands-on exposure to digital forensic investigation techniques and chain-of-custody evidence handling.',
    keyTakeaways: [
      'Utilized forensic tools like Autopsy for disk image analysis and artifact recovery.',
      'Analyzed system registry keys, memory dumps, and browser history artifacts.',
      'Prepared detailed digital forensic investigation logs adhering to standard procedures.'
    ]
  },
  {
    id: 'exp-3',
    role: 'Full Stack Development Intern',
    company: 'HETA Eduversity OPC Pvt. Ltd.',
    period: 'JUN – JUL 2025',
    location: 'Chennai, India',
    description: 'Developed responsive web components and backend endpoint logic for client applications.',
    keyTakeaways: [
      'Constructed clean UI interfaces and managed relational database connections.',
      'Integrated secure user authentication endpoints and validated input fields against injection attacks.',
      'Collaborated in an agile dev environment to deliver feature modules on schedule.'
    ]
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'cert-4',
    title: 'Prompt Engineering',
    issuer: 'AWS Training and Certification',
    date: '2026',
    credentialId: 'AWS-PROMPT-ENG-2026',
    badgeColor: '#FF9900',
    skillsVerified: ['Generative AI Concepts', 'Prompt Design Strategies', 'LLM Guardrails', 'AI Application Integration']
  },
  {
    id: 'cert-1',
    title: 'Cybersecurity Analyst Job Simulation',
    issuer: 'Forage',
    date: '2026',
    credentialId: 'FORAGE-CYBER-2026',
    badgeColor: '#5FC9A8',
    skillsVerified: ['SOC Incident Response', 'Security Alert Triaging', 'Log Corroboration', 'Executive Reporting']
  },
  {
    id: 'cert-2',
    title: 'Ethical Hacking',
    issuer: 'HCL GUVI',
    date: '2025',
    credentialId: 'GUVI-ETH-8821',
    badgeColor: '#E0A458',
    skillsVerified: ['Web App Penetration Testing', 'Reconnaissance with Nmap', 'Vulnerability Assessment', 'OWASP Standards']
  },
  {
    id: 'cert-3',
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    date: '2024',
    credentialId: 'CISCO-CS-99120',
    badgeColor: '#5FA8C9',
    skillsVerified: ['Network Security Principles', 'Threat Landscape', 'Data Confidentiality & Integrity', 'Security Policies']
  }
];

export const SAMPLE_LOGS: LogEntry[] = [
  {
    id: 'LOG-1001',
    timestamp: '2026-08-12 05:48:12',
    sourceIp: '192.168.1.45',
    user: 'admin',
    status: 'FAILED',
    event: 'Failed password attempt for root/admin account',
    severity: 'MEDIUM'
  },
  {
    id: 'LOG-1002',
    timestamp: '2026-08-12 05:48:14',
    sourceIp: '192.168.1.45',
    user: 'admin',
    status: 'FAILED',
    event: 'Failed password attempt for root/admin account',
    severity: 'MEDIUM'
  },
  {
    id: 'LOG-1003',
    timestamp: '2026-08-12 05:48:15',
    sourceIp: '192.168.1.45',
    user: 'admin',
    status: 'SUSPICIOUS',
    event: 'Rapid login failure velocity detected (3 attempts / 3s)',
    severity: 'HIGH'
  },
  {
    id: 'LOG-1004',
    timestamp: '2026-08-12 05:48:16',
    sourceIp: '192.168.1.45',
    user: 'admin',
    status: 'BLOCKED',
    event: 'Brute-force alert triggered. Source IP automatically rate-limited in IPTables.',
    severity: 'CRITICAL'
  },
  {
    id: 'LOG-1005',
    timestamp: '2026-08-12 05:50:02',
    sourceIp: '10.0.4.12',
    user: 'hithesh_analyst',
    status: 'SUCCESS',
    event: 'Multi-factor authentication validated successfully via SOC portal',
    severity: 'LOW'
  },
  {
    id: 'LOG-1006',
    timestamp: '2026-08-12 05:51:30',
    sourceIp: '172.16.0.8',
    user: 'guest_session',
    status: 'SUSPICIOUS',
    event: 'HTTP GET /api/v1/users?id=1%27%20OR%201%3D1-- - SQL payload signature matched',
    severity: 'HIGH'
  }
];

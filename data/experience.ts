export type Experience = {
  id: string
  role: string
  company: string
  location?: string
  period: string
  description: string
  bullets: string[]
  tags: string[]
}

export const experience: Experience[] = [
  {
    id: 'orbimesh',
    role: 'Founding AI Engineer',
    company: 'Orbimesh',
    location: 'Remote – Sweden',
    period: 'Aug 2025 – Apr 2026',
    description: 'Sweden-based enterprise automation startup. Co-architected stateful multi-agent orchestration engine with 100+ SaaS integrations and enterprise-grade security hardening.',
    bullets: [
      'Co-architected a stateful multi-agent orchestration engine in LangGraph with ReAct-based reasoning, explicit checkpointing, cycle handling, and HITL pause/resume — capabilities absent in linear chain-based agent frameworks.',
      'Engineered the Composio integration layer enabling autonomous agent access to 100+ enterprise SaaS platforms (Gmail, Slack, Notion, Zoho CRM, GitHub) via an OAuth2 credential vault; built the integration agent with autonomous app-detection and session management from scratch.',
      'Shipped 6 security hardening clusters: RCE mitigation, container sandbox with dropped Linux capabilities, JWT validation, rate limiting, and structured audit logging to meet enterprise compliance requirements.',
    ],
    tags: ['LangGraph', 'FastAPI', 'Composio', 'Multi-Agent AI', 'Docker'],
  },
  {
    id: 'lynk',
    role: 'Backend Developer Intern',
    company: 'LYNK',
    location: 'Remote',
    period: 'Apr 2025 – Aug 2025',
    description: 'Mental wellness startup building digital therapeutic tools. Engineered RESTful API modules for session management and content delivery with clean architecture.',
    bullets: [
      'Engineered RESTful API modules for core platform features including session management and content delivery, maintaining clean separation of business logic from data layers.',
      'Collaborated with the frontend team on ReactJS integration, aligning API response structures with component-level requirements for consistent, responsive user delivery.',
    ],
    tags: ['FastAPI', 'REST APIs', 'ReactJS', 'PostgreSQL'],
  },
]

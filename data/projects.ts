export type Project = {
  id: string
  title: string
  description: string
  bullets?: string[]
  tags: string[]
  year: string
  image?: string
  links: {
    github?: string
    demo?: string
    paper?: string
  }
  featured?: boolean
}

export const projects: Project[] = [
  {
    id: 'daksha',
    title: 'Daksha — AI Underwriting Platform',
    description:
      'Agentic loan & insurance underwriting with EBM risk grading, cross-document OCR validation, and a LangGraph pipeline with SSE-streamed real-time dashboard updates.',
    bullets: [
      'Built cross-document OCR validation to detect name mismatches across Aadhaar, salary slip, and bank statement, and to flag income anomalies exceeding a 20% delta — automating consistency checks that manual underwriters spend hours performing.',
      'Implemented a transparent A–E risk grading engine with hard-fail rules (FOIR above 55%, CIBIL below 600), per-feature EBM contribution scores, and a personalised improvement plan; meets RBI/IRDAI explainability requirements by design.',
      'Designed a LangGraph pipeline spanning KYC, fraud detection, rules-RAG over IRDAI, compliance, underwriting, and transparency, with SSE-streamed live updates to a React dashboard for real-time underwriter oversight.',
    ],
    tags: ['LangGraph', 'FastAPI', 'EBM', 'OCR', 'RAG', 'React + Vite'],
    year: '2026',
    image: '/projects/daksha.webp',
    links: { github: '#' },
    featured: true,
  },
  {
    id: 'niyati',
    title: 'Niyati — GST Risk Intelligence',
    description:
      'Neo4j knowledge graph for GST fraud detection — catches circular invoicing, ring-trading, and shell-vendor clusters across multi-hop traversals invisible to flat SQL queries.',
    bullets: [
      'Modelled GST entities (vendors, GSTINs, invoices, ITC claims) as a Neo4j knowledge graph to detect circular invoicing, ring-trading, and shell-vendor clusters across multi-hop traversals.',
      'Layered a multi-agent risk analysis pipeline (Risk Detective, Fraud Pattern Analyst, Explainer) over the graph with EBM-based vendor scoring; per-feature explanations are structured to serve as enforcement officer evidence.',
      'Hardened with PII hashing, JWT/RBAC, and circuit breakers around agent calls; architected for live GSTN API integration as the production next step.',
    ],
    tags: ['Neo4j', 'FastAPI', 'Next.js', 'LangGraph', 'EBM', 'JWT + RBAC'],
    year: '2026',
    links: { github: '#' },
  },
  {
    id: 'jansamadhan',
    title: 'JanSamadhan — Civic Grievance Platform',
    description:
      'National civic complaint platform with zero-external-API NLP routing across 14 departments, geographic de-duplication, and Supabase RLS data isolation. National finalist — India Innovates Hackathon.',
    bullets: [
      'Built a zero-external-API NLP classification layer using TF-IDF and Jaccard similarity to auto-route civic complaints across 14 government departments — no recurring API cost, suited for public-sector deployment budgets.',
      'Engineered geographic de-duplication combining Haversine distance and text similarity to merge duplicate reports from different citizens about the same issue, reducing officer queue noise at scale.',
      'Implemented a 7-level administrative geo-hierarchy (Country to Gram Panchayat) with SLA tracking and Supabase Row-Level Security enforcing citizen-only data access at the database layer.',
    ],
    tags: ['React', 'Node.js', 'Supabase', 'TF-IDF', 'NLP'],
    year: '2026',
    image: '/projects/jansamadhan.webp',
    links: { github: '#' },
  },
  {
    id: 'vivlit',
    title: 'Vivlit — Interactive Learning',
    description:
      'Engaging interactive platform for personalized learning experiences with modern UI and seamless user engagement.',
    tags: ['React', 'TypeScript', 'EdTech'],
    year: '2024',
    image: '/projects/vivlit.webp',
    links: { demo: 'https://vivlit.com' },
  },
]

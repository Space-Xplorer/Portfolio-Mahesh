export type ResearchPaper = {
  id: string
  title: string
  subtitle?: string
  abstract: string
  conference: string
  status: 'accepted' | 'under-review' | 'in-progress'
  role?: string
  year: string
  tags: string[]
  links: {
    paper?: string
    arxiv?: string
    github?: string
  }
}

export const research: ResearchPaper[] = [
  {
    id: 'wildfire-icica',
    title: 'Legacy-Compatible Onboard Wildfire Alerting',
    subtitle: 'Dormant-Trigger Architecture for Power-Constrained Satellite Payloads',
    abstract:
      'A dormant-trigger onboard processing architecture for legacy satellites using Landsat-8 SWIR and TIR band Planck inversion to activate a quantised CNN only when thermal anomalies are detected. This eliminates continuous compute load on power-constrained payloads. The detection output is encoded as a 26-byte CCSDS space packet within existing housekeeping telemetry, enabling wildfire alerts without modifications to satellite bus or ground station infrastructure.',
    conference: 'ICICA 2026 — Nova Publications',
    status: 'accepted',
    role: 'Main Author',
    year: '2026',
    tags: ['Onboard AI', 'TFLite', 'Landsat-8', 'CCSDS', 'Wildfire Detection', 'Satellite'],
    links: {
      paper: '#',
    },
  },
  {
    id: 'smart-irrigation',
    title: 'Smart Irrigation System: Geometric Optimization',
    subtitle: 'Graph-Theoretic Approach to Agricultural Water Distribution',
    abstract:
      'Geometric optimization of smart irrigation layouts using graph-theoretic methods to minimize water distribution inefficiencies across agricultural fields. Targets precision agriculture deployment at scale with data-driven layout optimization.',
    conference: 'ICICA 2026 — Nova Publications',
    status: 'accepted',
    role: 'Co-Author',
    year: '2026',
    tags: ['Optimization', 'Graph Theory', 'Smart Agriculture', 'Precision Agriculture'],
    links: {
      paper: '#',
    },
  },
  {
    id: 'unet-flood',
    title: 'U-Net Neural Surrogate for Urban Flood Forecasting',
    subtitle: 'Replacing HEC-RAS 2D Simulations with Deep Learning',
    abstract:
      'A U-Net based neural surrogate that replaces HEC-RAS 2D hydraulic simulations for real-time urban flood inundation mapping using ISPRS datasets. Achieves sub-minute inference on commodity hardware versus hours of simulation runtime, enabling rapid deployment for civic disaster response.',
    conference: 'ICSCOPE 2026',
    status: 'in-progress',
    year: '2026',
    tags: ['Deep Learning', 'U-Net', 'Urban Flooding', 'HEC-RAS', 'Disaster Response'],
    links: {},
  },
]

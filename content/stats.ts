export type HomeStat = {
  value: string
  label: string
  selfReported?: boolean
  enabled: boolean
}

// Stat strip under the hero. Figures marked self-reported come from my own records.
export const homeStats: HomeStat[] = [
  { value: '~300', label: 'Concurrent CTF users', selfReported: true, enabled: true },
  { value: '4th of ~60', label: 'Teams, ISOI hackathon', enabled: true },
  { value: 'Round 2', label: 'EY Techathon — Asian Paints', enabled: true },
  // [FILL: confirm paper status before enabling — rule 9 holds the wildfire paper]
  { value: '[FILL: 2 papers presented at ICICA 2026 — confirm rule 9 before enabling]', label: 'Papers', enabled: false },
]

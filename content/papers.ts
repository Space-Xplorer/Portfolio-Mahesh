export type PaperStatusChip = 'Presented' | 'In preparation' | 'Co-author'

export type PaperRecord = {
  id: string
  title: string
  chip: PaperStatusChip
  statusLine: string
  summary: string
}

export const papers: PaperRecord[] = [
  {
    id: 'wildfire-alerting-2026',
    // TODO(confirm): exact conference name from certificate (two similar names written), and preferred role description ("I presented" is true; do not add "main author" or "co-author" unless confirmed).
    title: 'Legacy-Compatible Onboard Wildfire Alerting',
    chip: 'Presented',
    statusLine: 'Presented online, January 2026.',
    summary:
      'A proposal for how satellites already in orbit could raise wildfire alerts through a software update instead of new hardware. A theoretical architecture. Publication status not confirmed.',
  },
  {
    id: 'wildfire-realtime-2026',
    // TODO(confirm): current status and one sentence on Maheshwar's part, in his words. Until then, do not print author names or a role.
    title: 'Enabling Real-Time Wildfire Detection on Legacy Earth Observation Satellites',
    chip: 'In preparation',
    statusLine: 'Team follow-up paper, in preparation (draft as of October 2026).',
    summary:
      "Tests the January idea with an onboard pipeline: a quick thermal and infrared check, then a small neural network, then an alert over the satellite's existing telemetry.",
  },
  {
    id: 'precision-home-gardening-2026',
    // TODO(confirm): (1) which title appears in the conference programme or certificate, since the PDF ("Precision Home Gardening: An Automated Irrigation Framework Using Hexagonal Spatial Layout and Geometric-Depth Profiling") and CV ("Smart Irrigation System: Geometric Optimization") differ, and (2) one sentence on Maheshwar's own contribution, in his words.
    title:
      'Precision Home Gardening: An Automated Irrigation Framework Using Hexagonal Spatial Layout and Geometric-Depth Profiling',
    chip: 'Co-author',
    statusLine:
      'Co-author. Presented by a co-author at the same conference as the January 2026 wildfire presentation. Sent to a publisher; publication not confirmed.',
    summary:
      'A low-cost garden irrigation controller: moisture sensors in a hexagonal layout at three depths, deeper readings weighted more, driving a small pump.',
  },
]

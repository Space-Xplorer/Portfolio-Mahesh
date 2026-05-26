export type SkillGroup = {
  label: string
  items: string[]
}

export const skills: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'C++'],
  },
  {
    label: 'Backend & AI',
    items: ['FastAPI', 'Flask', 'LangGraph', 'RAG Pipelines', 'REST APIs'],
  },
  {
    label: 'Frontend & DevOps',
    items: ['React.js', 'Next.js', 'Docker', 'Git', 'AWS', 'Vercel', 'Render'],
  },
  {
    label: 'Data & Core',
    items: ['PostgreSQL', 'Neo4j', 'MongoDB', 'Supabase', 'EBM / XAI', 'DSA'],
  },
]

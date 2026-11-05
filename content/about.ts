export type EducationRecord = {
  degree: string
  specialization: string
  institution: string
  graduation?: string
}

export const aboutProfile = {
  pageTitle: 'Engineering with curiosity and care.',
  introduction:
    'I enjoy understanding a problem, shaping a useful product, and building the systems that make it work.',
  approach:
    'I approach a new problem by making its users, constraints, system boundaries and evidence visible, then iterating on the parts that matter most.',
  preview:
    'I like working where thoughtful engineering meets useful products and clear experiences.',
  education: {
    degree: 'Bachelor of Technology in Computer Science',
    specialization: 'Minor in Artificial Intelligence & Machine Learning',
    institution: 'VNR VJIET',
    graduation: 'Expected May 2027',
  } satisfies EducationRecord,
  interests: ['Applied AI and research engineering', 'Product systems and interaction design', 'Visual storytelling'] as string[],
}

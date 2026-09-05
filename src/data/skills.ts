export type SkillCategory =
  | 'frontend'
  | 'backend'
  | 'databases'
  | 'ai'
  | 'devops'
  | 'tools'

export type Skill = {
  name: string
  category: SkillCategory
}

export const skills: Skill[] = [
  // Frontend
  { name: 'React', category: 'frontend' },
  { name: 'HTML/CSS', category: 'frontend' },
  { name: 'JavaScript', category: 'frontend' },
  // Backend
  { name: 'Python', category: 'backend' },
  { name: 'Java', category: 'backend' },
  { name: 'C#', category: 'backend' },
  { name: 'PHP', category: 'backend' },
  { name: 'FastAPI', category: 'backend' },
  // DB
  { name: 'PostgreSQL', category: 'databases' },
  { name: 'MongoDB', category: 'databases' },
  { name: 'MySQL', category: 'databases' },
  { name: 'Oracle', category: 'databases' },
  // IA & Data
  { name: 'Machine Learning', category: 'ai' },
  { name: 'Deep Learning', category: 'ai' },
  { name: 'NLP', category: 'ai' },
  { name: 'LLM', category: 'ai' },
  { name: 'Pandas', category: 'ai' },
  { name: 'NumPy', category: 'ai' },
  // DevOps & Tools
  { name: 'Git', category: 'devops' },
  { name: 'GitHub', category: 'devops' },
  { name: 'Docker', category: 'devops' },
  // Misc tools
  { name: 'VS Code', category: 'tools' },
]

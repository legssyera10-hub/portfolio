export type SkillCategory =
  | 'ml'
  | 'bigdata'
  | 'analytics'
  | 'languages'
  | 'databases'
  | 'mlops'

export type Skill = {
  name: string
  category: SkillCategory
}

export const skills: Skill[] = [
  // IA & machine learning
  { name: 'scikit-learn', category: 'ml' },
  { name: 'PyTorch', category: 'ml' },
  { name: 'XGBoost', category: 'ml' },
  { name: 'Deep Learning', category: 'ml' },
  { name: 'NLP', category: 'ml' },
  { name: 'LLM', category: 'ml' },
  { name: 'Graph Neural Networks', category: 'ml' },
  { name: 'Recommender Systems', category: 'ml' },
  // Big Data & data engineering
  { name: 'Apache Spark (PySpark)', category: 'bigdata' },
  { name: 'Hadoop / HDFS', category: 'bigdata' },
  { name: 'Apache Kafka', category: 'bigdata' },
  { name: 'Apache Airflow', category: 'bigdata' },
  { name: 'ETL / ELT', category: 'bigdata' },
  { name: 'Data Lake', category: 'bigdata' },
  { name: 'Data Warehouse', category: 'bigdata' },
  { name: 'Data Governance', category: 'bigdata' },
  // Analyse & visualisation
  { name: 'Pandas', category: 'analytics' },
  { name: 'NumPy', category: 'analytics' },
  { name: 'Matplotlib / Seaborn', category: 'analytics' },
  { name: 'Power BI', category: 'analytics' },
  { name: 'Streamlit', category: 'analytics' },
  // Langages
  { name: 'Python', category: 'languages' },
  { name: 'SQL', category: 'languages' },
  { name: 'Java', category: 'languages' },
  // Bases de donnees
  { name: 'PostgreSQL', category: 'databases' },
  { name: 'MongoDB', category: 'databases' },
  { name: 'MySQL', category: 'databases' },
  { name: 'Oracle', category: 'databases' },
  // Cloud, API & MLOps
  { name: 'Microsoft Azure', category: 'mlops' },
  { name: 'FastAPI', category: 'mlops' },
  { name: 'Docker', category: 'mlops' },
  { name: 'Git / GitHub', category: 'mlops' },
  { name: 'OpenTelemetry', category: 'mlops' },
]

import { Localized } from '../utils/locale'

export type Experience = {
  company: string
  role: Localized<string>
  period: string
  location?: Localized<string>
  summary?: Localized<string>
  tech?: string[]
  responsibilities?: Localized<string>[]
  achievements?: Localized<string>[]
  logo?: string
}

export const experiences: Experience[] = [
  {
    company: 'Office National des Chemins de Fer (ONCF)',
    role: {
      fr: "Stagiaire Data Engineering & Intelligence Artificielle (Projet de Fin d'Etudes)",
      en: 'Data Engineering & Artificial Intelligence Intern (Final Year Project)',
    },
    period: 'fév 2026 - Present',
    location: { fr: 'Maroc | Sur site', en: 'Morocco | On-site' },
    logo: '/logos/ONCF.png',
    summary: {
      fr: "Conception et développement d'une plateforme décisionnelle intégrée Data/IA pour optimiser les acheminements et la gestion du matériel roulant.",
      en: 'Design and development of an integrated Data/AI decision-making platform to optimize routing and rolling stock management.',
    },
    responsibilities: [
      { fr: 'Conception d une architecture data scalable (Data Lake / Data Warehouse)', en: 'Designed a scalable data architecture (Data Lake / Data Warehouse)' },
      { fr: "Développement de pipelines ETL/ELT pour l'intégration des données opérationnelles", en: 'Developed ETL/ELT pipelines to integrate operational data' },
      { fr: "Implémentation de modèles d'Intelligence Artificielle pour l'optimisation logistique", en: 'Implemented AI models for logistics optimization' },
      { fr: 'Création de tableaux de bord décisionnels avancés', en: 'Created advanced decision-making dashboards' },
      { fr: 'Mise en place de bonnes pratiques de Data Governance (qualité, traçabilité, sécurité des données)', en: 'Established Data Governance best practices for quality, traceability, and data security' },
    ],
    tech: ['Data Engineering', 'Artificial Intelligence', 'ETL/ELT', 'Data Lake', 'Data Warehouse', 'Data Governance', 'Data Visualization'],
    achievements: [
      { fr: "Développement d'une plateforme décisionnelle intégrée Data/IA pour l'optimisation logistique ferroviaire", en: 'Built an integrated Data/AI decision platform for rail logistics optimization' },
      { fr: "Renforcement de la gouvernance et de l'exploitation des données métier", en: 'Strengthened governance and operational use of business data' },
    ],
  },
  {
    company: 'CHU Mohammed VI Oujda',
    role: { fr: 'Stagiaire', en: 'Intern' },
    period: 'Jul 2025 - Sep 2025',
    location: { fr: 'Oujda, Maroc', en: 'Oujda, Morocco' },
    logo: '/logos/chu.png',
    summary: {
      fr: "Développement d'une solution intelligente de gestion des patients et rendez-vous",
      en: 'Built an intelligent solution for patient and appointment management',
    },
    responsibilities: [
      { fr: "Développement d'une solution intelligente de gestion des patients et rendez-vous", en: 'Built an intelligent solution for patient and appointment management' },
      { fr: "Intégration d'IA pour résumer les dossiers médicaux", en: 'Integrated AI to summarize medical records' },
      { fr: "Assistance à l'analyse clinique", en: 'Assisted with clinical analysis' },
      { fr: "Optimisation de la planification des rendez-vous", en: 'Optimized appointment scheduling' },
    ],
    tech: ['Python', 'IA', 'Machine Learning', 'FastAPI', 'MongoDB'],
    achievements: [
      { fr: "Amélioration de l'efficacité de gestion des patients", en: 'Improved patient management efficiency' },
      { fr: "Réduction du temps d'analyse des dossiers médicaux", en: 'Reduced time needed to review medical records' },
    ],
  },
  {
    company: 'YoSoBox',
    role: { fr: 'Stagiaire en optimisation web', en: 'Web performance intern' },
    period: 'Jul 2024 - Aug 2024',
    location: { fr: 'Oujda, Maroc', en: 'Oujda, Morocco' },
    logo: '/logos/yosobox.png',
    summary: {
      fr: 'Optimisation des performances de sites WordPress et Magento 2',
      en: 'Optimized performance for WordPress and Magento 2 websites',
    },
    responsibilities: [
      { fr: 'Audit des performances de sites WordPress et Magento 2', en: 'Audited performance for WordPress and Magento 2 sites' },
      { fr: 'Optimisation du code, des plugins et extensions', en: 'Optimized code, plugins, and extensions' },
      { fr: 'Mise en place de cache avancé et optimisation des images', en: 'Implemented advanced caching and image optimization' },
      { fr: 'Tests de performance et reporting', en: 'Ran performance tests and reporting' },
    ],
    tech: ['WordPress', 'Magento 2', 'MySQL', 'Optimisation'],
    achievements: [
      { fr: "Réductions significatives des temps de chargement (jusqu'à ~40%)", en: 'Significant load time reductions (up to ~40%)' },
      { fr: 'Documentation professionnelle des optimisations', en: 'Documented optimizations professionally' },
    ],
  },
]

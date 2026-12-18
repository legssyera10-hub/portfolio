import { Localized } from '../utils/locale'
import type { Cover } from '../components/ui/CoverBackground'

export type Experience = {
  company: string
  role: Localized<string>
  /** Format "MM/AAAA - MM/AAAA" ; une fin "Present" marque le poste en cours. */
  period: string
  location?: Localized<string>
  /** Site du produit ou de l'entreprise, lie depuis le nom. */
  url?: string
  summary?: Localized<string>
  tech?: string[]
  responsibilities?: Localized<string>[]
  achievements?: Localized<string>[]
  /** Photo de fond de la carte. */
  cover?: Cover
  /** Bandeau de fond du panneau "En cours" du hero, pour le poste actuel. */
  banner?: Cover
}

export const experiences: Experience[] = [
  {
    company: 'Cabinet Connect',
    role: {
      fr: 'Concepteur & Développeur SaaS médical',
      en: 'Medical SaaS Designer & Developer',
    },
    period: '2026 - Present',
    url: 'https://www.cabinet-connect.net',
    cover: { wide: '/experience/cabinet-connect-v3.webp', mobile: '/experience/cabinet-connect-v3-mobile.webp' },
    banner: {
      wide: '/experience/cabinet-connect-banner.svg',
      mobile: '/experience/cabinet-connect-banner-mobile.svg',
      scrim: 'none',
    },
    summary: {
      fr: 'Solution de gestion médicale déployée auprès de deux médecins et commercialisée par abonnement mensuel.',
      en: 'Medical practice management solution deployed with two doctors and sold as a monthly subscription.',
    },
    responsibilities: [
      { fr: "Conception et développement d'une solution de gestion médicale", en: 'Designed and built a medical practice management solution' },
      { fr: 'Évolution fonctionnelle continue', en: 'Continuous feature development' },
    ],
    achievements: [
      { fr: 'Solution déployée auprès de deux médecins', en: 'Deployed with two doctors' },
      { fr: 'Commercialisée par abonnement mensuel', en: 'Sold as a monthly subscription' },
    ],
  },
  {
    company: 'Office National des Chemins de Fer (ONCF)',
    role: {
      fr: "Stagiaire PFE Data & IA",
      en: 'Data & AI Final-Year Intern',
    },
    period: '02/2026 - 08/2026',
    location: { fr: 'Rabat, Maroc', en: 'Rabat, Morocco' },
    cover: { wide: '/experience/oncf-pfe-v2.webp', mobile: '/experience/oncf-pfe-v2-mobile.webp' },
    summary: {
      fr: "Conception et industrialisation de solutions Data & IA pour l'automatisation des workflows métier et la restitution d'indicateurs de performance opérationnelle, au sein de la Direction Performance et Transformation.",
      en: 'Designed and industrialized Data & AI solutions to automate business workflows and report operational performance indicators, within the Performance and Transformation Division.',
    },
    responsibilities: [
      { fr: "Analyse et modélisation des processus liés aux demandes d'acheminement et aux essais techniques du matériel roulant", en: 'Analyzed and modeled the processes behind routing requests and rolling stock technical tests' },
      { fr: "Modélisation des données et développement d'une plateforme centralisée de gestion et de suivi des demandes (API REST FastAPI, PostgreSQL)", en: 'Designed the data model and built a centralized platform to manage and track requests (FastAPI REST API, PostgreSQL)' },
    ],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Docker'],
    achievements: [
      { fr: '2 processus métier cartographiés et digitalisés', en: '2 business processes mapped and digitized' },
      { fr: 'Plateforme destinée au Département Coordination Clients & Production Clients', en: 'Platform built for the Client Coordination & Client Production Department' },
    ],
  },
  {
    company: 'CHU Mohammed VI Oujda',
    role: { fr: 'Stagiaire Data & IA', en: 'Data & AI Intern' },
    period: '07/2025 - 09/2025',
    location: { fr: 'Oujda, Maroc', en: 'Oujda, Morocco' },
    cover: { wide: '/experience/chu-data-ia-v3.webp', mobile: '/experience/chu-data-ia-v3-mobile.webp' },
    summary: {
      fr: 'Application web de gestion des patients intégrant un modèle prédictif et de l\'IA générative au parcours de soin.',
      en: 'Patient management web app bringing a predictive model and generative AI into the care pathway.',
    },
    responsibilities: [
      { fr: "Modèle prédictif XGBoost d'optimisation des rendez-vous, intégré en temps réel au parcours de soin", en: 'XGBoost predictive model to optimize appointments, integrated in real time into the care pathway' },
      { fr: 'IA générative (API Gemini) : aide au diagnostic et résumés automatiques de dossiers patients', en: 'Generative AI (Gemini API): diagnostic support and automatic patient record summaries' },
      { fr: 'Application web 3 profils (médecin, secrétariat, administration) sur base MongoDB', en: 'Web app with 3 roles (doctor, front desk, administration) on MongoDB' },
    ],
    tech: ['XGBoost', 'API Gemini', 'MongoDB', 'Docker', 'React', 'TypeScript'],
  },
  {
    company: 'YoSoBox',
    role: { fr: 'Stagiaire Optimisation Web', en: 'Web Optimization Intern' },
    period: '07/2024 - 08/2024',
    location: { fr: 'Oujda, Maroc', en: 'Oujda, Morocco' },
    cover: { wide: '/experience/yosobox-web.webp', mobile: '/experience/yosobox-web-mobile.webp' },
    responsibilities: [
      { fr: 'Audit et optimisation de sites WordPress et Magento 2 (plugins, cache, bases de données)', en: 'Audited and optimized WordPress and Magento 2 sites (plugins, caching, databases)' },
    ],
    tech: ['WordPress', 'Magento 2', 'MySQL'],
    achievements: [
      { fr: 'Réduction significative des temps de chargement', en: 'Significantly reduced load times' },
    ],
  },
]

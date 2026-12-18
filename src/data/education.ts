import { Localized } from '../utils/locale'
import type { Cover } from '../components/ui/CoverBackground'

export type Education = {
  title: Localized<string>
  /** Etablissement, affiche sous le titre ; omis s'il ne doit pas apparaitre. */
  school?: string
  period: string
  location?: Localized<string>
  bullets?: Localized<string>[]
  logo?: string
  /** Photo de fond de la carte. */
  cover?: Cover
}

export const education: Education[] = [
  {
    title: {
      fr: 'Big Data & Intelligence Artificielle – Informatique',
      en: 'Big Data & Artificial Intelligence – Computer Science',
    },
    school: 'Université Internationale de Rabat (UIR)',
    period: '09/2023 - 06/2026',
    location: { fr: 'Rabat, Maroc', en: 'Rabat, Morocco' },
    bullets: [
      { fr: "Diplôme d'Ingénieur d'État en Big Data & Intelligence Artificielle", en: 'State Engineering Degree in Big Data & Artificial Intelligence' },
      { fr: 'Formation axée sur la data science, le machine learning, le data engineering et le développement d\'applications intelligentes', en: 'Program focused on data science, machine learning, data engineering and building intelligent applications' },
    ],
    logo: '/logos/uir.png',
    cover: { wide: '/education/uir.webp', mobile: '/education/uir-mobile.webp', scrim: 'soft' },
  },
  {
    title: {
      fr: 'Classes Préparatoires MP (Mathématiques & Physique)',
      en: 'Preparatory Classes MP (Mathematics & Physics)',
    },
    period: '09/2021 - 06/2023',
    location: { fr: 'Oujda, Maroc', en: 'Oujda, Morocco' },
    bullets: [
      { fr: "Réussite au CNC, admissible aux grandes écoles d'ingénieurs marocaines", en: 'Passed the CNC, admissible to top Moroccan engineering schools' },
      { fr: 'Formation intensive en mathématiques, physique et informatique : rigueur, méthode et résolution de problèmes complexes', en: 'Intensive training in mathematics, physics and computer science: rigor, method and complex problem solving' },
    ],
    logo: '/logos/cpge.png',
    cover: { wide: '/education/cpge.webp', mobile: '/education/cpge-mobile.webp', scrim: 'soft' },
  },
]

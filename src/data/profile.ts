import { Localized } from '../utils/locale'

type LocalizedField = Localized<string> | string

export const profile = {
  name: 'LEGSSYER Mohammed Anas',
  firstName: 'Mohammed Anas',
  lastName: 'Legssyer',
  role: {
    fr: 'Ingénieur en Big Data & Intelligence Artificielle',
    en: 'Big Data & Artificial Intelligence Engineer',
  } as LocalizedField,
  bio: {
    fr: "Ingénieur en Big Data & Intelligence Artificielle, passionné par l'innovation, la Data, l'IA et le développement de solutions intelligentes.",
    en: 'Big Data & Artificial Intelligence Engineer, passionate about innovation, data-driven technologies, AI, and building intelligent solutions.',
  } as LocalizedField,
  // Place an image at /public/profile.jpg to use it
  photo: '/profile.jpg',
  // Zoom de la photo (1 = normal, 1.2 = 20% plus zoome)
  photoScale: 1.25,
  // Photo dediee a la section About
  aboutPhoto: '/about-portrait-v2.webp',
  aboutPhotoScale: 1.25,
  // Contact info (a personnaliser)
  email: 'legssyera10@gmail.com',
  phone: '0682850803',
  location: {
    fr: 'Rabat, Maroc',
    en: 'Rabat, Morocco',
  } as LocalizedField,
  availability: {
    fr: 'Ouvert aux opportunités en Data & IA',
    en: 'Open to opportunities in Data & AI',
  } as LocalizedField,
  social: {
    github: 'https://github.com/legssyera10-hub',
    linkedin: 'https://www.linkedin.com/in/anas-legssyer',
  },
}

export function initialsFromName(name: string) {
  const parts = name.trim().split(/\s+/)
  const first = parts[0]?.[0] || ''
  const last = parts[parts.length - 1]?.[0] || ''
  return (first + last).toUpperCase()
}

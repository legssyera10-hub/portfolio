import { skills } from '../../data/skills'
import { projects } from '../../data/projects'
import { experiences } from '../../data/experience'
import { education } from '../../data/education'

export type Station = {
  id: string
  /** Cle de traduction sous `nav.` */
  key: string
  /** Volume reel de la section, affiche a cote de la station. */
  count?: number
}

/** Les sections de la page, dans l'ordre de lecture : la ligne les relie. */
export const STATIONS: readonly Station[] = [
  { id: 'top', key: 'home' },
  { id: 'about', key: 'about' },
  { id: 'skills', key: 'skills', count: skills.length },
  { id: 'projects', key: 'projects', count: projects.length },
  { id: 'experience', key: 'experience', count: experiences.length },
  { id: 'education', key: 'education', count: education.length },
  { id: 'contact', key: 'contact' },
]

export const STATION_IDS = STATIONS.map((s) => s.id)

import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import ProjectModal from '../components/ProjectModal'
import Reveal from '../components/animations/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import { STAGGER } from '../lib/motion'
import { resolveLang } from '../utils/locale'

export default function ProjectsSection() {
  const { t, i18n } = useTranslation()
  const lang = resolveLang(i18n.language)
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  // Le projet le plus recent ouvre la section, en pleine largeur
  const [featured, ...rest] = projects

  return (
    <section id="projects" className="station">
      <SectionHeader title={t('projects.title')} />

      <Reveal>
        <ProjectCard project={featured} lang={lang} featured onOpen={() => setOpenIndex(0)} />
      </Reveal>

      <ul className="mt-5 grid gap-5 md:grid-cols-2">
        {rest.map((project, i) => {
          // Nombre impair : la derniere fiche prend toute la largeur plutot
          // que de rester seule dans sa rangee
          const wide = rest.length % 2 === 1 && i === rest.length - 1
          return (
            <Reveal
              key={project.title.fr}
              as="li"
              delay={(i % 2) * STAGGER}
              className={wide ? 'md:col-span-2' : undefined}
            >
              <ProjectCard
                project={project}
                lang={lang}
                featured={wide}
                onOpen={() => setOpenIndex(i + 1)}
              />
            </Reveal>
          )
        })}
      </ul>

      {/* Une seule modale pour toute la section, au lieu d'une par fiche */}
      <ProjectModal
        project={openIndex === null ? null : projects[openIndex]}
        lang={lang}
        onClose={() => setOpenIndex(null)}
      />
    </section>
  )
}

import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { projects } from '../data/projects'
import ProjectEntry from './ProjectCard'
import ProjectModal from '../components/ProjectModal'
import Reveal from '../components/animations/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import { resolveLang } from '../utils/locale'

const CATEGORIES = ['all', 'ai', 'web', 'data'] as const
type Category = (typeof CATEGORIES)[number]

export default function ProjectsSection() {
  const { t, i18n } = useTranslation()
  const lang = resolveLang(i18n.language)
  const [filter, setFilter] = useState<Category>('all')
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const filtered = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  )

  return (
    <section id="projects" className="above-grain border-b border-border py-section-y">
      <div className="container-page">
        <SectionHeader
          index={3}
          eyebrow={t('nav.projects')}
          title={t('projects.title')}
          subtitle={t('projects.subtitle')}
        />

        <Reveal>
          <div
            role="group"
            aria-label={t('projects.title')}
            className="flex flex-wrap gap-x-5 gap-y-2"
          >
            {CATEGORIES.map((c) => {
              const isActive = filter === c
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setFilter(c)}
                  aria-pressed={isActive}
                  className={`border-b py-1 text-sm transition-colors duration-fast ease-out hover:text-accent ${
                    isActive ? 'border-accent text-accent' : 'border-transparent text-text-secondary'
                  }`}
                >
                  {t(`projects.filters.${c}`)}
                </button>
              )
            })}
          </div>
        </Reveal>

        <div className="mt-5">
          {filtered.map((project, i) => (
            <ProjectEntry
              key={project.title.fr}
              project={project}
              index={i}
              lang={lang}
              onOpen={() => setOpenIndex(projects.indexOf(project))}
            />
          ))}
        </div>
      </div>

      {/* Une seule modale pour toute la section, au lieu d'une par carte */}
      <ProjectModal
        project={openIndex === null ? null : projects[openIndex]}
        lang={lang}
        onClose={() => setOpenIndex(null)}
      />
    </section>
  )
}

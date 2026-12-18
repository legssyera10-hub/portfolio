import { useTranslation } from 'react-i18next'
import { ArrowUpRight, Expand } from 'lucide-react'
import { Project } from '../data/projects'
import PipelineCover from '../components/ui/PipelineCover'
import { Lang, pickLocalized } from '../utils/locale'

type Props = {
  project: Project
  lang: Lang
  onOpen: () => void
  /** Le projet mis en avant occupe toute la largeur, image et texte cote a cote. */
  featured?: boolean
}

/**
 * Fiche projet. La couverture est un bouton : les projets sont atteignables
 * au clavier et ouvrent la modale de detail.
 */
export default function ProjectCard({ project, lang, onOpen, featured = false }: Props) {
  const { t } = useTranslation()
  const title = pickLocalized(project.title, lang)
  const description = pickLocalized(project.description, lang)

  return (
    <article
      className={`panel group/card flex h-full flex-col overflow-hidden transition-shadow duration-base ease-out hover:shadow-card ${
        featured ? 'md:grid md:grid-cols-12' : ''
      }`}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`${t('projects.open')} : ${title}`}
        className={`group/cover relative block w-full overflow-hidden border-b border-border text-left focus-visible:outline-offset-[-4px] ${
          featured ? 'md:col-span-7 md:border-b-0 md:border-r' : ''
        }`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt=""
            width={1400}
            height={875}
            loading="lazy"
            decoding="async"
            className={`aspect-[16/10] w-full transition-transform duration-slow ease-out group-hover/card:scale-[1.015] ${
              project.imageFit === 'contain'
                ? 'bg-white object-contain p-4'
                : 'bg-surface-raised object-cover object-left-top'
            } ${featured ? 'md:h-full' : ''}`}
            style={{ filter: 'var(--plate-filter)' }}
          />
        ) : project.pipeline ? (
          <PipelineCover steps={project.pipeline} caption={t('projects.noImage')} />
        ) : (
          <span className="block aspect-[16/10] w-full bg-surface-raised" />
        )}
        <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-2 rounded-sm border border-border bg-surface px-3 py-2 text-xs font-semibold text-text opacity-0 transition-opacity duration-base ease-out group-hover/card:opacity-100 group-focus-visible/cover:opacity-100">
          <Expand size={13} aria-hidden="true" />
          {t('projects.open')}
        </span>
      </button>

      <div className={`flex flex-1 flex-col p-5 md:p-6 ${featured ? 'md:col-span-5' : ''}`}>
        <div className="flex items-center justify-between gap-4">
          <p className="label-mono">{t(`projects.categoryLabels.${project.category}`)}</p>
          {project.metric && (
            <p className="flex items-baseline gap-2 text-right">
              <span className="title whitespace-nowrap text-md text-accent">
                {pickLocalized(project.metric.value, lang)}
              </span>
              <span className="text-xs text-text-secondary">
                {pickLocalized(project.metric.label, lang)}
              </span>
            </p>
          )}
        </div>

        <h3 className={`title mt-3 ${featured ? 'text-xl' : 'text-lg'}`}>{title}</h3>
        <p className="mt-3 text-text-secondary">{description}</p>

        <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1">
          {project.tech.map((tech) => (
            <li key={tech} className="font-mono text-xs text-text-secondary">
              {tech}
            </li>
          ))}
        </ul>

        {(project.github || project.demo) && (
          <div className="mt-auto flex flex-wrap items-center gap-5 pt-5">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="link-underline inline-flex items-center gap-1 text-sm font-semibold"
              >
                {t('projects.buttons.code')}
                <ArrowUpRight size={14} aria-hidden="true" />
                <span className="sr-only">— {title}</span>
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="link-underline inline-flex items-center gap-1 text-sm font-semibold"
              >
                {t('projects.buttons.demo')}
                <ArrowUpRight size={14} aria-hidden="true" />
                <span className="sr-only">— {title}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

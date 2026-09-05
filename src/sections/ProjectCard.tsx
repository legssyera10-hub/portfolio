import { useTranslation } from 'react-i18next'
import { ArrowUpRight, Maximize2 } from 'lucide-react'
import Reveal from '../components/animations/Reveal'
import { Project } from '../data/projects'
import { Lang, pickLocalized } from '../utils/locale'
import { STAGGER } from '../lib/motion'

type Props = {
  project: Project
  index: number
  lang: Lang
  onOpen: () => void
}

/**
 * Entree de projet pleine largeur, image et texte alternes d'une entree a
 * l'autre. L'image est un bouton : les projets sont atteignables au clavier,
 * ce qui n'etait pas le cas de l'ancien <article onClick>.
 */
export default function ProjectEntry({ project, index, lang, onOpen }: Props) {
  const { t } = useTranslation()
  const title = pickLocalized(project.title, lang)
  const description = pickLocalized(project.description, lang)
  const imageFirst = index % 2 === 0

  return (
    <article className="grid items-center gap-5 border-t border-border py-7 md:grid-cols-12 md:gap-6">
      <Reveal
        delay={STAGGER}
        className={
          imageFirst
            ? 'md:col-span-7 md:row-start-1'
            : 'md:col-span-7 md:col-start-6 md:row-start-1'
        }
      >
        <button
          type="button"
          onClick={onOpen}
          aria-label={`${title} — ${t('projectModal.description')}`}
          className="group relative block w-full overflow-hidden rounded-sm focus-visible:outline-accent"
        >
          <span className="plate block overflow-hidden">
            {project.image ? (
              <img
                src={project.image}
                alt=""
                width={1400}
                height={875}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover transition duration-slow ease-out group-hover:scale-[1.02]"
              />
            ) : (
              <span className="block aspect-[16/10] w-full bg-surface-raised" />
            )}
          </span>
          <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-sm bg-bg px-3 py-2 opacity-0 transition-opacity duration-base ease-out group-hover:opacity-100 group-focus-visible:opacity-100">
            <Maximize2 size={14} aria-hidden="true" />
            <span className="label-mono">{t('projects.buttons.demo')}</span>
          </span>
        </button>
      </Reveal>

      <div
        className={
          imageFirst
            ? 'md:col-span-4 md:col-start-9 md:row-start-1'
            : 'md:col-span-4 md:col-start-1 md:row-start-1'
        }
      >
        <Reveal>
          <p className="label-mono">
            <span className="text-accent">{String(index + 1).padStart(2, '0')}</span>
            <span aria-hidden="true"> — </span>
            {t(`projects.categoryLabels.${project.category}`)}
          </p>
        </Reveal>

        <Reveal variant="mask" delay={STAGGER}>
          <h3 className="mt-3 font-display text-xl tracking-title">{title}</h3>
        </Reveal>

        <Reveal delay={STAGGER * 2}>
          <p className="mt-3 text-text-secondary">{description}</p>
        </Reveal>

        <Reveal delay={STAGGER * 3}>
          <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1">
            {project.tech.map((tech) => (
              <li key={tech} className="label-mono normal-case tracking-normal">
                {tech}
              </li>
            ))}
          </ul>
        </Reveal>

        {(project.github || project.demo) && (
          <Reveal delay={STAGGER * 4}>
            <div className="mt-5 flex flex-wrap items-center gap-5">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline inline-flex items-center gap-1 text-sm"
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
                  className="link-underline inline-flex items-center gap-1 text-sm"
                >
                  {t('projects.buttons.demo')}
                  <ArrowUpRight size={14} aria-hidden="true" />
                  <span className="sr-only">— {title}</span>
                </a>
              )}
            </div>
          </Reveal>
        )}
      </div>
    </article>
  )
}

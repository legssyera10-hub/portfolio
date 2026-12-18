import { useTranslation } from 'react-i18next'
import { ArrowUpRight } from 'lucide-react'
import { experiences } from '../data/experience'
import Reveal from '../components/animations/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import CoverBackground, { COVER_CARD_CLASS } from '../components/ui/CoverBackground'
import { STAGGER } from '../lib/motion'
import { formatPeriod, Lang, periodBounds, pickLocalized, resolveLang } from '../utils/locale'

export default function ExperienceSection() {
  const { t, i18n } = useTranslation()
  const lang = resolveLang(i18n.language)

  return (
    <section id="experience" className="station">
      <SectionHeader title={t('experience.title')} />

      <ol className="grid gap-5">
        {experiences.map((exp, i) => (
          <Reveal key={`${exp.company}-${i}`} as="li">
            <Entry exp={exp} lang={lang} />
          </Reveal>
        ))}
      </ol>
    </section>
  )
}

function Entry({ exp, lang }: { exp: (typeof experiences)[number]; lang: Lang }) {
  const { t } = useTranslation()
  const role = pickLocalized(exp.role, lang)
  const summary = exp.summary ? pickLocalized(exp.summary, lang) : null
  const location = exp.location ? pickLocalized(exp.location, lang) : null
  const { ongoing } = periodBounds(exp.period, lang)

  return (
    <article
      className={`panel grid gap-5 p-5 md:grid-cols-12 md:gap-6 md:p-6 ${
        exp.cover ? COVER_CARD_CLASS : ''
      }`}
    >
      {exp.cover && <CoverBackground cover={exp.cover} />}

      {/* Colonne de reperes : quand et ou. En tete sur mobile, a droite
          sur grand ecran pour laisser le texte ouvrir la lecture */}
      <div className="md:order-last md:col-span-3 md:text-right">
        <p className="flex items-center gap-2 font-mono text-xs text-text md:justify-end">
          {ongoing && <span aria-hidden="true" className="node node-live" />}
          {formatPeriod(exp.period, lang)}
          {ongoing && <span className="sr-only">({t('experience.current')})</span>}
        </p>
        {location && <p className="mt-1 text-sm text-text-secondary">{location}</p>}
      </div>

      <div className="md:col-span-9">
        <h3 className="title text-lg">{role}</h3>
        <p className="mt-1 text-text-secondary">
          {exp.url ? (
            <a
              href={exp.url}
              target="_blank"
              rel="noreferrer"
              className="link-underline inline-flex items-center gap-1 text-text-secondary"
            >
              {exp.company}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ) : (
            exp.company
          )}
        </p>

        {summary && <p className="mt-4 max-w-measure">{summary}</p>}

        <div className="mt-5 grid gap-5 lg:grid-cols-2 lg:gap-6">
          {exp.responsibilities && (
            <Reveal delay={STAGGER}>
              <h4 className="label-mono">{t('experience.responsibilities')}</h4>
              <ul className="mt-3 grid gap-2">
                {exp.responsibilities.map((r, i) => (
                  <li key={i} className="flex gap-3 text-sm text-text-secondary">
                    <span aria-hidden="true" className="mt-[0.6em] h-px w-3 shrink-0 bg-border-strong" />
                    <span>{pickLocalized(r, lang)}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {exp.achievements && (
            <Reveal delay={STAGGER * 2}>
              <h4 className="label-mono">{t('experience.achievements')}</h4>
              <ul className="mt-3 grid gap-2">
                {exp.achievements.map((a, i) => (
                  <li key={i} className="flex gap-3 text-sm text-text">
                    <span aria-hidden="true" className="mt-[0.6em] h-[2px] w-3 shrink-0 rounded-full bg-accent" />
                    <span>{pickLocalized(a, lang)}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>

        {exp.tech && (
          <ul aria-label={t('experience.technologies')} className="mt-5 flex flex-wrap gap-2">
            {exp.tech.map((tech) => (
              <li key={tech} className="tag bg-bg text-xs">
                {tech}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}

import { useTranslation } from 'react-i18next'
import { experiences } from '../data/experience'
import Reveal from '../components/animations/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import { STAGGER } from '../lib/motion'
import { Lang, pickLocalized, resolveLang } from '../utils/locale'

export default function ExperienceSection() {
  const { t, i18n } = useTranslation()
  const lang = resolveLang(i18n.language)

  return (
    <section id="experience" className="above-grain border-b border-border py-section-y">
      <div className="container-page">
        <SectionHeader
          index={4}
          eyebrow={t('nav.experience')}
          title={t('experience.title')}
          subtitle={t('experience.subtitle')}
        />

        {/* Un seul rendu par experience : l'ancienne timeline dupliquait
            chaque entree dans le DOM (variante desktop + variante mobile) */}
        <ol>
          {experiences.map((exp, i) => (
            <Entry key={`${exp.company}-${i}`} exp={exp} lang={lang} />
          ))}
        </ol>
      </div>
    </section>
  )
}

function Entry({ exp, lang }: { exp: (typeof experiences)[number]; lang: Lang }) {
  const { t } = useTranslation()
  const role = pickLocalized(exp.role, lang)
  const summary = exp.summary ? pickLocalized(exp.summary, lang) : null
  const location = exp.location ? pickLocalized(exp.location, lang) : null

  return (
    <li className="grid gap-4 border-t border-border py-7 md:grid-cols-12 md:gap-6">
      {/* Colonne de reperes */}
      <Reveal className="md:col-span-3">
        <p className="label-mono text-accent">{exp.period}</p>
        {location && <p className="label-mono mt-2">{location}</p>}
        {exp.logo && (
          <img
            src={exp.logo}
            alt=""
            width={96}
            height={96}
            loading="lazy"
            decoding="async"
            className="mt-4 h-7 w-auto max-w-[7rem] object-contain opacity-80"
          />
        )}
      </Reveal>

      <div className="md:col-span-9">
        <Reveal variant="mask">
          <h3 className="font-display text-xl tracking-title">{role}</h3>
        </Reveal>

        <Reveal delay={STAGGER}>
          <p className="mt-1 text-text-secondary">{exp.company}</p>
        </Reveal>

        {summary && (
          <Reveal delay={STAGGER * 2}>
            <p className="mt-4 max-w-measure text-text">{summary}</p>
          </Reveal>
        )}

        {exp.responsibilities && (
          <Reveal delay={STAGGER * 3}>
            <div className="mt-5">
              <h4 className="label-mono">{t('experience.responsibilities')}</h4>
              <ul className="mt-3 max-w-measure">
                {exp.responsibilities.map((r, i) => (
                  <li key={i} className="flex gap-3 py-1 text-text-secondary">
                    <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-border-strong" />
                    <span>{pickLocalized(r, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        )}

        {exp.achievements && (
          <Reveal delay={STAGGER * 4}>
            <div className="mt-5">
              <h4 className="label-mono">{t('experience.achievements')}</h4>
              <ul className="mt-3 max-w-measure">
                {exp.achievements.map((a, i) => (
                  <li key={i} className="flex gap-3 py-1 text-text">
                    <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-accent" />
                    <span>{pickLocalized(a, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        )}

        {exp.tech && (
          <Reveal delay={STAGGER * 5}>
            <div className="mt-5">
              <h4 className="label-mono">{t('experience.technologies')}</h4>
              <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
                {exp.tech.map((tech) => (
                  <li key={tech} className="label-mono normal-case tracking-normal">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        )}
      </div>
    </li>
  )
}

import { useTranslation } from 'react-i18next'
import { education } from '../data/education'
import Reveal from '../components/animations/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import { STAGGER } from '../lib/motion'
import { Lang, pickLocalized, resolveLang } from '../utils/locale'

export default function EducationSection() {
  const { t, i18n } = useTranslation()
  const lang = resolveLang(i18n.language)

  return (
    <section id="education" className="above-grain border-b border-border py-section-y">
      <div className="container-page">
        {/* Sans intitule : "Education" ferait doublon avec le titre */}
        <SectionHeader index={5} title={t('education.title')} subtitle={t('education.subtitle')} />

        <ol>
          {education.map((entry, i) => (
            <Entry key={`${entry.school}-${i}`} entry={entry} lang={lang} />
          ))}
        </ol>
      </div>
    </section>
  )
}

function Entry({ entry, lang }: { entry: (typeof education)[number]; lang: Lang }) {
  const location = entry.location ? pickLocalized(entry.location, lang) : null

  return (
    <li className="grid gap-4 border-t border-border py-7 md:grid-cols-12 md:gap-6">
      <Reveal className="md:col-span-3">
        <p className="label-mono text-accent">{entry.period}</p>
        {location && <p className="label-mono mt-2">{location}</p>}
        {entry.logo && (
          <img
            src={entry.logo}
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
          <h3 className="font-display text-xl tracking-title">
            {pickLocalized(entry.title, lang)}
          </h3>
        </Reveal>

        <Reveal delay={STAGGER}>
          <p className="mt-1 text-text-secondary">{entry.school}</p>
        </Reveal>

        {entry.bullets && (
          <Reveal delay={STAGGER * 2}>
            <ul className="mt-4 max-w-measure">
              {entry.bullets.map((bullet, i) => (
                <li key={i} className="flex gap-3 py-1 text-text-secondary">
                  <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-border-strong" />
                  <span>{pickLocalized(bullet, lang)}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </li>
  )
}

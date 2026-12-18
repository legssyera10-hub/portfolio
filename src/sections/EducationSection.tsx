import { useTranslation } from 'react-i18next'
import { education } from '../data/education'
import Reveal from '../components/animations/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import CoverBackground, { COVER_CARD_CLASS } from '../components/ui/CoverBackground'
import { formatPeriod, Lang, pickLocalized, resolveLang } from '../utils/locale'

export default function EducationSection() {
  const { t, i18n } = useTranslation()
  const lang = resolveLang(i18n.language)

  return (
    <section id="education" className="station">
      <SectionHeader title={t('education.title')} />

      <ol className="grid gap-5 md:grid-cols-2">
        {education.map((entry, i) => (
          <Reveal key={`${entry.period}-${i}`} as="li">
            <Entry entry={entry} lang={lang} />
          </Reveal>
        ))}
      </ol>
    </section>
  )
}

function Entry({ entry, lang }: { entry: (typeof education)[number]; lang: Lang }) {
  const location = entry.location ? pickLocalized(entry.location, lang) : null

  return (
    <article
      className={`panel flex h-full flex-col p-5 md:p-6 ${entry.cover ? COVER_CARD_CLASS : ''}`}
    >
      {entry.cover && <CoverBackground cover={entry.cover} />}

      <div className="flex items-center gap-4">
        {entry.logo && (
          <span className="flex h-[3.25rem] w-[3.25rem] shrink-0 items-center justify-center rounded-sm border border-border bg-white p-2">
            <img
              src={entry.logo}
              alt=""
              width={96}
              height={96}
              loading="lazy"
              decoding="async"
              className="max-h-full w-auto object-contain"
            />
          </span>
        )}
        <div>
          <p className="font-mono text-xs text-text">{formatPeriod(entry.period, lang)}</p>
          {location && <p className="mt-1 text-sm text-text-secondary">{location}</p>}
        </div>
      </div>

      <h3 className="title mt-5 text-lg">{pickLocalized(entry.title, lang)}</h3>
      {entry.school && <p className="mt-1 text-text-secondary">{entry.school}</p>}

      {entry.bullets && (
        <ul className="mt-4 grid gap-2">
          {entry.bullets.map((bullet, i) => (
            <li key={i} className="flex gap-3 text-sm text-text-secondary">
              <span aria-hidden="true" className="mt-[0.6em] h-px w-3 shrink-0 bg-border-strong" />
              <span>{pickLocalized(bullet, lang)}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}

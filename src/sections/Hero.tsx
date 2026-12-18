import { motion, useReducedMotion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { ArrowDown, FileText } from 'lucide-react'
import { profile } from '../data/profile'
import { experiences } from '../data/experience'
import { getCvUrl } from '../utils/cv'
import { periodBounds, pickLocalized, resolveLang } from '../utils/locale'
import { DUR_SLOW, EASE_ENTRANCE } from '../lib/motion'
import CoverBackground, { COVER_CARD_CLASS } from '../components/ui/CoverBackground'

// Le poste en cours : celui dont la periode n'a pas de fin
const current = experiences.find((e) => periodBounds(e.period, 'fr').ongoing)
// Sigle de l'entreprise quand il existe : "Office ... (ONCF)" -> "ONCF"
const currentCompany = current?.company.match(/\(([^)]+)\)/)?.[1] ?? current?.company

export default function Hero() {
  const { t, i18n } = useTranslation()
  const lang = resolveLang(i18n.language)
  const reduceMotion = useReducedMotion()

  const role = pickLocalized(profile.role, lang)

  // Entree en cascade : opacite + 10px, jamais de scale.
  // Sous prefers-reduced-motion, seule l'opacite subsiste.
  const rise = (delay: number) =>
    reduceMotion
      ? {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 0.2 },
        }
      : {
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: DUR_SLOW + 0.1, delay, ease: EASE_ENTRANCE },
        }

  return (
    <section id="top" className="pb-section-y pt-7 md:pt-9">
      <div className="grid gap-7 md:grid-cols-12 md:gap-6">
        <div className="hero-column md:col-span-8">
          <motion.h1 {...rise(0.06)} className="display wdth-hero hero-name font-bold">
            <span className="block">{profile.firstName}</span>
            <span className="block">{profile.lastName}</span>
          </motion.h1>

          <motion.p {...rise(0.12)} className="title text-balance mt-6 text-xl">
            {role}
          </motion.p>

          <motion.p {...rise(0.16)} className="mt-4 max-w-[52ch] text-md text-text-secondary">
            {t('hero.statement')}
          </motion.p>

          <motion.div {...rise(0.2)} className="mt-6 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn btn-primary">
              {t('hero.cta')}
              <ArrowDown size={15} aria-hidden="true" />
            </a>
            <a
              href={getCvUrl(lang)}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <FileText size={15} aria-hidden="true" />
              {t('hero.download')}
            </a>
          </motion.div>
        </div>

        <motion.figure {...rise(0.1)} className="max-w-[20rem] md:col-span-4 md:max-w-none">
          <div className="plate">
            <img
              src="/portrait.jpg"
              alt={t('hero.portraitAlt')}
              width={720}
              height={900}
              decoding="async"
              fetchPriority="high"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </motion.figure>
      </div>

      {/* Le poste en cours : la station ou la ligne s'arrete aujourd'hui */}
      {current && (
        <motion.div
          {...rise(0.26)}
          className={`panel mt-8 p-5 md:p-6 ${
            // Avec un bandeau, le texte s'arrete avant le logo dessine a droite
            current.banner ? `${COVER_CARD_CLASS} md:pr-[10rem]` : ''
          }`}
        >
          {current.banner && <CoverBackground cover={current.banner} />}
          <div className="grid gap-4 md:grid-cols-12 md:items-center md:gap-6">
            <div className="md:col-span-3">
              <p className="label-mono flex items-center gap-2 text-text">
                <span aria-hidden="true" className="node node-live" />
                {t('hero.now')}
              </p>
              <p className="mt-1 font-mono text-xs text-text-secondary">
                {t('hero.since')} {periodBounds(current.period, lang).start}
              </p>
            </div>

            <div className="md:col-span-9">
              <p className="title text-md">
                {pickLocalized(current.role, lang)}
                <span className="text-text-secondary">
                  {' · '}
                  {current.url ? (
                    <a href={current.url} target="_blank" rel="noreferrer" className="link-underline text-text-secondary">
                      {currentCompany}
                    </a>
                  ) : (
                    currentCompany
                  )}
                </span>
              </p>
              {current.summary && (
                <p className="mt-1 text-text-secondary">{pickLocalized(current.summary, lang)}</p>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </section>
  )
}

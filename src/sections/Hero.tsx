import { motion, useReducedMotion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { profile } from '../data/profile'
import { getCvUrl } from '../utils/cv'
import { pickLocalized, resolveLang } from '../utils/locale'

const EASE_ENTRANCE: [number, number, number, number] = [0.16, 1, 0.3, 1]

export default function Hero() {
  const { t, i18n } = useTranslation()
  const lang = resolveLang(i18n.language)
  const reduceMotion = useReducedMotion()

  const role = pickLocalized(profile.role, lang)
  const bio = pickLocalized(profile.bio, lang)
  const availability = pickLocalized(profile.availability, lang)
  const location = pickLocalized(profile.location, lang)

  // Entree en cascade : opacite + 8px, jamais de scale.
  // Sous prefers-reduced-motion, seule l'opacite subsiste.
  const rise = (delay: number) =>
    reduceMotion
      ? {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 0.2 },
        }
      : {
          initial: { opacity: 0, y: 8 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.32, delay, ease: EASE_ENTRANCE },
        }

  return (
    <section className="above-grain border-b border-border">
      <div className="container-page pb-section-y pt-7">
        <motion.p {...rise(0)} className="label-mono flex items-center gap-3">
          <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-accent" />
          {availability}
        </motion.p>

        <div className="mt-7 grid gap-7 md:grid-cols-12 md:gap-6">
          {/* Colonne editoriale */}
          <div className="md:col-span-7">
            <motion.p {...rise(0.04)} className="label-mono">
              {t('hero.greeting')}
            </motion.p>

            <motion.h1 {...rise(0.08)} className="mt-3 text-5xl tracking-display">
              {profile.name}
            </motion.h1>

            <motion.p
              {...rise(0.12)}
              className="mt-5 font-display text-xl tracking-title text-text"
            >
              {role}
            </motion.p>

            <motion.hr {...rise(0.16)} className="rule mt-6" />

            <motion.p {...rise(0.2)} className="mt-6 max-w-measure text-md text-text-secondary">
              {bio}
            </motion.p>

            <motion.div {...rise(0.24)} className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn btn-primary">
                {t('hero.cta')}
              </a>
              <a
                href={getCvUrl(lang)}
                download
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                {t('hero.download')}
              </a>
            </motion.div>
          </div>

          {/* Portrait, traite comme une planche imprimee */}
          <motion.figure {...rise(0.12)} className="md:col-span-4 md:col-start-9">
            <div className="border border-border">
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
            <figcaption className="label-mono mt-3">{location}</figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  )
}

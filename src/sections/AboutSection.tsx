import { useTranslation } from 'react-i18next'
import { profile } from '../data/profile'
import Reveal from '../components/animations/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import { STAGGER } from '../lib/motion'
import { pickLocalized, resolveLang } from '../utils/locale'

export default function AboutSection() {
  const { t, i18n } = useTranslation()
  const lang = resolveLang(i18n.language)

  const role = pickLocalized(profile.role, lang)
  const paragraphs =
    (t('about.paragraphs', {
      returnObjects: true,
      name: `${profile.firstName} ${profile.lastName}`,
      // En milieu de phrase, le titre perd sa majuscule en francais
      role: lang === 'fr' ? role.charAt(0).toLowerCase() + role.slice(1) : role,
    }) as string[]) || []
  const expertise = (t('about.expertise', { returnObjects: true }) as string[]) || []

  return (
    <section id="about" className="station">
      <SectionHeader title={t('about.title')} />

      <div className="grid gap-7 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-7">
          {paragraphs.map((paragraph, i) => (
            <Reveal key={i} delay={i * STAGGER}>
              <p
                className={
                  i === 0
                    ? 'max-w-measure text-lg leading-snug text-text'
                    : 'mt-5 max-w-measure text-text-secondary'
                }
              >
                {paragraph}
              </p>
            </Reveal>
          ))}

          {/* Domaines : une liste reliee par la ligne, comme la navigation */}
          <Reveal delay={STAGGER * 3}>
            <h3 className="label-mono mt-8">{t('about.expertiseTitle')}</h3>
            <ul className="mt-4 grid gap-x-6 sm:grid-cols-2">
              {expertise.map((item) => (
                <li key={item} className="flex items-center gap-3 border-t border-border py-3">
                  <span aria-hidden="true" className="node node-done scale-[0.7]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={STAGGER} className="md:col-span-5" as="figure">
          <div className="plate">
            <img
              src={profile.aboutPhoto}
              alt={t('hero.portraitAlt')}
              width={1000}
              height={1250}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

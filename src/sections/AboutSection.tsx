import { useTranslation } from 'react-i18next'
import { profile } from '../data/profile'
import Reveal from '../components/animations/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import { STAGGER } from '../lib/motion'
import { pickLocalized, resolveLang } from '../utils/locale'

export default function AboutSection() {
  const { t, i18n } = useTranslation()
  const lang = resolveLang(i18n.language)

  const paragraphs =
    (t('about.paragraphs', {
      returnObjects: true,
      name: profile.name,
      role: pickLocalized(profile.role, lang),
    }) as string[]) || []
  const expertise = (t('about.expertise', { returnObjects: true }) as string[]) || []

  return (
    <section id="about" className="above-grain border-b border-border py-section-y">
      <div className="container-page">
        <SectionHeader
          index={1}
          eyebrow={t('nav.about')}
          title={t('about.title')}
          subtitle={t('about.subtitle')}
        />

        <div className="grid gap-7 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-7">
            {paragraphs.map((paragraph, i) => (
              <Reveal key={i} delay={i * STAGGER}>
                <p className={`max-w-measure text-text-secondary ${i > 0 ? 'mt-4' : ''}`}>
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={STAGGER} className="md:col-span-4 md:col-start-9" as="figure">
            <div className="plate">
              <img
                src={profile.aboutPhoto}
                alt={t('hero.portraitAlt')}
                width={800}
                height={1134}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>

        {/* Domaines d'expertise — index a filets, pas des cartes */}
        <div className="mt-8">
          <Reveal>
            <h3 className="font-display text-lg tracking-title">{t('about.expertiseTitle')}</h3>
          </Reveal>

          <ul className="mt-5 grid gap-x-6 sm:grid-cols-2">
            {expertise.map((item, i) => (
              <Reveal key={item} delay={i * STAGGER} as="li" className="border-t border-border">
                <div className="flex items-baseline gap-4 py-3">
                  <span className="label-mono text-accent">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-text">{item}</span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

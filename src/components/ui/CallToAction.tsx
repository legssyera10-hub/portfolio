import { useTranslation } from 'react-i18next'
import { ArrowRight } from 'lucide-react'
import Reveal from '../animations/Reveal'
import { getCvUrl } from '../../utils/cv'
import { resolveLang } from '../../utils/locale'
import { STAGGER } from '../../lib/motion'

/**
 * Bloc de conclusion unique. Il reunit les deux messages d'appel a l'action
 * qui etaient auparavant affiches a trois lignes d'ecart sur la page d'accueil.
 */
export default function CallToAction() {
  const { t, i18n } = useTranslation()
  const lang = resolveLang(i18n.language)

  return (
    <section className="above-grain py-section-y-lg">
      <div className="container-page">
        <Reveal variant="mask">
          <p className="max-w-[20ch] font-display text-3xl tracking-display">{t('cta.ready')}</p>
        </Reveal>

        <Reveal delay={STAGGER}>
          <p className="mt-5 max-w-measure text-text-secondary">{t('cta.primary')}</p>
        </Reveal>

        <Reveal delay={STAGGER * 2}>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#contact" className="btn btn-primary">
              {t('cta.buttonContact')}
              <ArrowRight size={15} aria-hidden="true" />
            </a>
            <a
              href={getCvUrl(lang)}
              download
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              {t('cta.download')}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

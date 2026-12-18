import { useTranslation } from 'react-i18next'
import { ArrowUpRight, FileText } from 'lucide-react'
import { profile } from '../data/profile'
import Reveal from '../components/animations/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import { getCvUrl } from '../utils/cv'
import { pickLocalized, resolveLang } from '../utils/locale'

export default function ContactSection() {
  const { t, i18n } = useTranslation()
  const lang = resolveLang(i18n.language)
  const availability = pickLocalized(profile.availability, lang)
  const location = pickLocalized(profile.location, lang)
  const telHref = `tel:${profile.phone.replace(/^0/, '+212').replace(/\s+/g, '')}`

  const channels = [
    { label: t('contact.info.email'), value: profile.email, href: `mailto:${profile.email}` },
    // 0682850803 -> 06 82 85 08 03
    { label: t('contact.info.phone'), value: profile.phone.replace(/(\d{2})(?=\d)/g, '$1 '), href: telHref },
    { label: 'LinkedIn', value: 'in/anas-legssyer', href: profile.social.linkedin },
    { label: 'GitHub', value: 'legssyera10-hub', href: profile.social.github },
    { label: t('contact.info.location'), value: location, href: null },
  ]

  return (
    <section id="contact" className="station">
      <SectionHeader title={t('contact.title')} />

      <Reveal className="max-w-2xl">
        <p className="label-mono flex items-center gap-3">
          <span aria-hidden="true" className="node node-live" />
          <span className="text-text">{availability}</span>
        </p>

        <h3 className="sr-only">{t('contact.channels')}</h3>
        <dl className="mt-5 border-b border-border">
          {channels.map((c) => (
            <div key={c.label} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 border-t border-border py-4">
              <dt className="label-mono">{c.label}</dt>
              <dd className="min-w-0 break-words">
                {c.href ? (
                  <a
                    href={c.href}
                    {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="link-underline inline-flex items-center gap-1 font-medium"
                  >
                    {c.value}
                    {c.href.startsWith('http') && <ArrowUpRight size={14} aria-hidden="true" />}
                  </a>
                ) : (
                  <span>{c.value}</span>
                )}
              </dd>
            </div>
          ))}
        </dl>

        <a
          href={getCvUrl(lang)}
          target="_blank"
          rel="noreferrer"
          className="btn btn-secondary mt-6"
        >
          <FileText size={15} aria-hidden="true" />
          {t('contact.download')}
        </a>
      </Reveal>
    </section>
  )
}

import { useTranslation } from 'react-i18next'
import { profile } from '../../data/profile'
import { getCvUrl } from '../../utils/cv'
import { resolveLang } from '../../utils/locale'

export default function Footer() {
  const { t, i18n } = useTranslation()
  const lang = resolveLang(i18n.language)
  const year = new Date().getFullYear()

  const links = [
    { href: profile.social.linkedin, label: 'LinkedIn' },
    { href: profile.social.github, label: 'GitHub' },
    { href: getCvUrl(lang), label: `${t('header.cv')} (PDF)` },
  ]

  return (
    <footer className="mt-section-y border-t border-border bg-surface">
      <div className="container-page flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-3 text-sm text-text-secondary">
          <span aria-hidden="true" className="node node-done" />
          {t('footer.rights', { year })}
        </p>

        <nav aria-label={t('footer.social')}>
          <ul className="flex flex-wrap items-center gap-5">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline text-sm"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}

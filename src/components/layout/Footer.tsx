import { useTranslation } from 'react-i18next'
import { profile } from '../../data/profile'
import { getCvUrl } from '../../utils/cv'
import { resolveLang } from '../../utils/locale'

export default function Footer() {
  const { t, i18n } = useTranslation()
  const lang = resolveLang(i18n.language)
  const year = new Date().getFullYear()

  const links = [
    { href: profile.social.linkedin, label: 'LinkedIn', download: false },
    { href: profile.social.github, label: 'GitHub', download: false },
    { href: getCvUrl(lang), label: 'CV (PDF)', download: true },
  ]

  return (
    <footer className="above-grain border-t border-border">
      <div className="container-page flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="label-mono">{t('footer.rights', { year })}</p>

        <nav aria-label={t('footer.social')}>
          <ul className="flex flex-wrap items-center gap-5">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  {...(l.download ? { download: true } : {})}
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

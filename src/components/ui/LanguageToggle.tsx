import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import i18n from '../../i18n/i18n'
import { resolveLang } from '../../utils/locale'

export default function LanguageToggle() {
  const { t } = useTranslation()
  const [lang, setLang] = useState(() => resolveLang(i18n.language))

  useEffect(() => {
    const handler = (lng: string) => setLang(resolveLang(lng))
    i18n.on('languageChanged', handler)
    return () => {
      i18n.off('languageChanged', handler)
    }
  }, [])

  const next = lang === 'fr' ? 'en' : 'fr'

  const toggle = () => {
    i18n.changeLanguage(next)
    try {
      localStorage.setItem('lang', next)
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`${t('language.toggleLabel')} : ${next.toUpperCase()}`}
      className="control"
    >
      <span className="label-mono text-current">{lang.toUpperCase()}</span>
    </button>
  )
}

import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function ThemeToggle() {
  const { t } = useTranslation()
  // Le script inline de index.html a deja pose la classe avant le premier
  // rendu : on lit l'etat reel du DOM, plus de desynchronisation.
  const [dark, setDark] = useState(
    () => typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
  )

  const toggle = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    document.documentElement.style.colorScheme = next ? 'dark' : 'light'
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t('theme.toggleLabel')}
      aria-pressed={dark}
      className="control"
    >
      {dark ? <Moon size={15} aria-hidden="true" /> : <Sun size={15} aria-hidden="true" />}
      <span className="label-mono hidden text-current sm:inline">
        {dark ? t('theme.dark') : t('theme.light')}
      </span>
    </button>
  )
}

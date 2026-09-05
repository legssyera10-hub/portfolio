import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Menu, X } from 'lucide-react'
import ThemeToggle from '../ui/ThemeToggle'
import LanguageToggle from '../ui/LanguageToggle'
import { profile, initialsFromName } from '../../data/profile'
import useActiveSection from '../../hooks/useActiveSection'

const NAV = [
  { id: 'top', key: 'home' },
  { id: 'about', key: 'about' },
  { id: 'skills', key: 'skills' },
  { id: 'projects', key: 'projects' },
  { id: 'experience', key: 'experience' },
  { id: 'education', key: 'education' },
  { id: 'contact', key: 'contact' },
] as const

const SECTION_IDS = NAV.map((n) => n.id)

export default function Header() {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const active = useActiveSection(isHome ? SECTION_IDS : [])
  const [open, setOpen] = useState(false)

  const panelRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  const close = useCallback(() => {
    setOpen(false)
    triggerRef.current?.focus()
  }, [])

  // Verrouillage du defilement, echappement et piege de focus
  useEffect(() => {
    if (!open) return

    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        close()
        return
      }
      if (e.key !== 'Tab' || !panelRef.current) return
      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      )
      if (!focusables.length) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    panelRef.current?.querySelector<HTMLElement>('a[href]')?.focus()

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = overflow
    }
  }, [open, close])

  // Referme le panneau lorsqu'on passe au-dessus du point de rupture
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const hrefFor = (id: string) => (isHome ? `#${id}` : `/#${id}`)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg">
      <div className="container-page flex min-h-header-h items-center gap-5">
        <Link
          to="/"
          aria-label={profile.name}
          className="shrink-0 whitespace-nowrap font-display text-md tracking-title text-text transition-colors duration-fast ease-out hover:text-accent"
        >
          {/* Sous 640px, le monogramme : le nom complet deborderait la barre */}
          <span aria-hidden="true" className="xl:hidden">{initialsFromName(profile.name)}</span>
          <span aria-hidden="true" className="hidden xl:inline">{profile.name}</span>
        </Link>

        <nav aria-label={t('nav.label')} className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-5">
            {NAV.map((n) => {
              const isActive = isHome && active === n.id
              return (
                <li key={n.id}>
                  <a
                    href={hrefFor(n.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`whitespace-nowrap border-b py-1 text-sm transition-colors duration-fast ease-out hover:text-accent ${
                      isActive
                        ? 'border-accent text-accent'
                        : 'border-transparent text-text-secondary'
                    }`}
                  >
                    {t(`nav.${n.key}`)}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 lg:ml-5">
          <LanguageToggle />
          <ThemeToggle />
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-label={t('nav.openMenu')}
            aria-expanded={open}
            aria-controls="menu-mobile"
            className="control lg:hidden"
          >
            <Menu size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Panneau de navigation mobile — pleine page, traite en sommaire */}
      {open && (
        <div
          id="menu-mobile"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={t('nav.label')}
          className="fixed inset-0 z-50 flex flex-col bg-bg lg:hidden"
        >
          <div className="container-page flex h-header-h shrink-0 items-center border-b border-border">
            <span className="truncate font-display text-md tracking-title">{profile.name}</span>
            <button
              type="button"
              onClick={close}
              aria-label={t('nav.closeMenu')}
              className="control ml-auto shrink-0"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label={t('nav.label')} className="container-page flex-1 overflow-y-auto py-5">
            <ul>
              {NAV.map((n, i) => (
                <li key={n.id} className="border-b border-border">
                  <a
                    href={hrefFor(n.id)}
                    onClick={close}
                    aria-current={isHome && active === n.id ? 'true' : undefined}
                    className="flex items-baseline gap-4 py-4 transition-colors duration-fast ease-out hover:text-accent"
                  >
                    <span className="label-mono">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-xl tracking-title">
                      {t(`nav.${n.key}`)}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  )
}

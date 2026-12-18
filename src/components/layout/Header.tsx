import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FileText, Menu, X } from 'lucide-react'
import ThemeToggle from '../ui/ThemeToggle'
import LanguageToggle from '../ui/LanguageToggle'
import StationLine from './StationLine'
import StationBar from './StationBar'
import { profile } from '../../data/profile'
import { getCvUrl } from '../../utils/cv'
import { resolveLang } from '../../utils/locale'

type Props = {
  active: string | null
  progress: number
  hrefFor: (id: string) => string
}

export default function Header({ active, progress, hrefFor }: Props) {
  const { t, i18n } = useTranslation()
  const lang = resolveLang(i18n.language)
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

  const brand = (
    <>
      <span aria-hidden="true" className="node node-active" />
      <span className="title truncate text-base">
        {/* Nom complet, sauf entre lg et xl ou la ligne de navigation a besoin de place */}
        <span className="hidden sm:inline lg:hidden xl:inline">{profile.firstName} </span>
        <span className="sm:hidden lg:inline xl:hidden">M. A. </span>
        {profile.lastName}
      </span>
    </>
  )

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg">
      <div className="container-page flex min-h-header-h items-center gap-4">
        <Link
          to="/"
          aria-label={profile.name}
          className="flex min-w-0 items-center gap-3 text-text transition-colors duration-fast ease-out hover:text-accent lg:shrink-0"
        >
          {brand}
        </Link>

        <nav aria-label={t('nav.label')} className="ml-6 hidden lg:block xl:ml-9">
          <StationBar active={active} progress={progress} hrefFor={hrefFor} />
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          <a
            href={getCvUrl(lang)}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary ml-2 hidden sm:inline-flex"
          >
            <FileText size={15} aria-hidden="true" />
            {t('header.cv')}
          </a>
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

      {/* Sous le point de rupture, la ligne devient une barre de progression */}
      <span aria-hidden="true" className="absolute inset-x-0 -bottom-px h-[2px] lg:hidden">
        <span
          className="block h-full origin-left bg-accent transition-transform duration-fast ease-out"
          style={{ transform: `scaleX(${progress})` }}
        />
      </span>

      {/* Panneau de navigation mobile : la meme ligne, a grande echelle */}
      {open && (
        <div
          id="menu-mobile"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={t('nav.label')}
          className="fixed inset-0 z-50 flex flex-col bg-bg lg:hidden"
        >
          <div className="container-page flex h-header-h shrink-0 items-center gap-4 border-b border-border">
            <span className="flex min-w-0 items-center gap-3">{brand}</span>
            <button
              type="button"
              onClick={close}
              aria-label={t('nav.closeMenu')}
              className="control ml-auto shrink-0"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label={t('nav.label')} className="container-page flex-1 overflow-y-auto py-6">
            <StationLine
              active={active}
              progress={progress}
              hrefFor={hrefFor}
              onNavigate={() => setOpen(false)}
            />
            <a
              href={getCvUrl(lang)}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary mt-7 w-full sm:hidden"
            >
              <FileText size={15} aria-hidden="true" />
              {t('header.cv')}
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}

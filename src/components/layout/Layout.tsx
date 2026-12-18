import { ReactNode, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Toaster } from 'react-hot-toast'
import Header from './Header'
import Footer from './Footer'
import { STATION_IDS } from './stations'
import useActiveSection from '../../hooks/useActiveSection'

/**
 * Amene la vue sur l'ancre demandee lors d'une navigation cote client
 * (le navigateur ne le fait pas de lui-meme avec React Router).
 */
function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 })
      return
    }
    const target = document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView({ block: 'start' })
  }, [pathname, hash])

  return null
}

export default function Layout({ children }: { children: ReactNode }) {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const { active, progress } = useActiveSection(isHome ? STATION_IDS : [])
  const hrefFor = (id: string) => (isHome ? `#${id}` : `/#${id}`)

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToHash />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-gutter focus:top-3 focus:z-[60] focus:inline-flex focus:rounded-sm focus:border focus:border-accent focus:bg-surface focus:px-4 focus:py-3 focus:text-sm focus:text-text"
      >
        {t('nav.skip')}
      </a>

      <Header active={active} progress={progress} hrefFor={hrefFor} />

      {/* La ligne de navigation vit dans l'en-tete : le contenu prend toute la largeur */}
      <main id="main" className="container-page min-w-0 flex-1">
        {children}
      </main>

      <Footer />
      <Toaster
        position="bottom-right"
        toastOptions={{
          className: 'toast',
          duration: 5000,
        }}
      />
    </div>
  )
}

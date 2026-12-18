import { CSSProperties } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { STATIONS } from './stations'
import { EASE_ENTRANCE } from '../../lib/motion'

type Props = {
  active: string | null
  /** 0 -> 1 : remplissage de la ligne. */
  progress: number
  hrefFor: (id: string) => string
  onNavigate?: () => void
}

/**
 * La ligne, verticale, dans le menu mobile : chaque section est une station,
 * reliee aux autres comme les etapes d'un pipeline de donnees ou les gares
 * d'une ligne ferroviaire. Sur grand ecran, voir StationBar.
 * Le trait se remplit au fil de la lecture ; le compte a cote d'une station
 * est le volume reel de la section (projets, experiences...).
 */
export default function StationLine({
  active,
  progress,
  hrefFor,
  onNavigate,
}: Props) {
  const { t } = useTranslation()
  const reduceMotion = useReducedMotion()
  const activeIndex = STATIONS.findIndex((s) => s.id === active)
  // Hauteur fixe d'un arret : le trait relie exactement les centres des noeuds
  const style = { '--stop': '3.5rem' } as CSSProperties

  return (
    <ol className="relative" style={style}>
      {/* Trait de fond, dessine au chargement */}
      <motion.span
        aria-hidden="true"
        className="absolute left-[4px] top-[calc(var(--stop)/2)] bottom-[calc(var(--stop)/2)] w-px origin-top bg-border"
        initial={reduceMotion ? false : { scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.9, ease: EASE_ENTRANCE, delay: 0.1 }}
      />
      {/* Trait parcouru */}
      <span
        aria-hidden="true"
        className="absolute left-[3.5px] top-[calc(var(--stop)/2)] bottom-[calc(var(--stop)/2)] w-[2px] origin-top rounded-full bg-accent transition-transform duration-fast ease-out"
        style={{ transform: `scaleY(${progress})` }}
      />

      {STATIONS.map((s, i) => {
        const isActive = i === activeIndex
        const isDone = activeIndex > -1 && i < activeIndex
        return (
          <li key={s.id} className="relative flex h-[var(--stop)] items-center">
            <a
              href={hrefFor(s.id)}
              onClick={onNavigate}
              aria-current={isActive ? 'true' : undefined}
              className="group flex w-full items-center gap-3 rounded-xs"
            >
              <motion.span
                aria-hidden="true"
                className={`node relative ${isActive ? 'node-active' : isDone ? 'node-done' : ''} group-hover:border-accent`}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, ease: EASE_ENTRANCE, delay: 0.15 + i * 0.07 }}
              />
              <span
                className={`flex flex-1 items-baseline justify-between gap-3 transition-colors duration-fast ease-out group-hover:text-accent title text-lg ${isActive ? 'font-semibold text-text' : 'text-text-secondary'}`}
              >
                {t(`nav.${s.key}`)}
                {s.count !== undefined && (
                  <span className="font-mono text-2xs font-normal text-text-secondary">
                    {String(s.count).padStart(2, '0')}
                  </span>
                )}
              </span>
            </a>
          </li>
        )
      })}
    </ol>
  )
}

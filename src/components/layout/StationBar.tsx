import { motion, useReducedMotion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { STATIONS } from './stations'
import { EASE_ENTRANCE } from '../../lib/motion'

type Props = {
  active: string | null
  /** 0 -> 1 : remplissage de la ligne. */
  progress: number
  hrefFor: (id: string) => string
}

/**
 * La ligne couchee dans l'en-tete : les stations s'alignent sur un trait
 * horizontal, libelle sous chaque noeud, comme un plan de ligne de train.
 * Chaque arret a une largeur fixe : le trait relie exactement le centre du
 * premier noeud a celui du dernier.
 */
export default function StationBar({ active, progress, hrefFor }: Props) {
  const { t } = useTranslation()
  const reduceMotion = useReducedMotion()
  const activeIndex = STATIONS.findIndex((s) => s.id === active)

  return (
    <ol className="relative flex [--stop-w:4.75rem] xl:[--stop-w:5.75rem]">
      {/* Trait de fond, dessine au chargement */}
      <motion.span
        aria-hidden="true"
        className="absolute left-[calc(var(--stop-w)/2)] right-[calc(var(--stop-w)/2)] top-[4px] h-px origin-left bg-border-strong"
        initial={reduceMotion ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.9, ease: EASE_ENTRANCE, delay: 0.1 }}
      />
      {/* Trait parcouru */}
      <span
        aria-hidden="true"
        className="absolute left-[calc(var(--stop-w)/2)] right-[calc(var(--stop-w)/2)] top-[3.5px] h-[2px] origin-left rounded-full bg-accent transition-transform duration-fast ease-out"
        style={{ transform: `scaleX(${progress})` }}
      />

      {STATIONS.map((s, i) => {
        const isActive = i === activeIndex
        const isDone = activeIndex > -1 && i < activeIndex
        return (
          <li key={s.id} className="relative w-[var(--stop-w)]">
            <a
              href={hrefFor(s.id)}
              aria-current={isActive ? 'true' : undefined}
              className="group flex flex-col items-center gap-2 rounded-xs"
            >
              <motion.span
                aria-hidden="true"
                className={`node relative ${isActive ? 'node-active' : isDone ? 'node-done' : ''} group-hover:border-accent`}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, ease: EASE_ENTRANCE, delay: 0.15 + i * 0.07 }}
              />
              <span
                className={`whitespace-nowrap text-[0.75rem] transition-colors xl:text-xs duration-fast ease-out group-hover:text-accent ${
                  isActive ? 'font-semibold text-text' : 'text-text-secondary'
                }`}
              >
                {t(`nav.${s.key}`)}
              </span>
            </a>
          </li>
        )
      })}
    </ol>
  )
}

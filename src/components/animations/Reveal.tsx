import { motion, useReducedMotion } from 'framer-motion'
import { ReactNode } from 'react'
import { DUR_REVEAL, DUR_SLOW, EASE_ENTRANCE, VIEWPORT } from '../../lib/motion'

type Tag = 'div' | 'li' | 'figure' | 'span'

// Les composants motion sont crees une seule fois, au chargement du module.
// Les creer pendant le rendu produirait un nouveau type a chaque passe :
// React remonterait l'element et l'animation repartirait de son etat initial.
const MOTION = {
  div: motion.div,
  li: motion.li,
  figure: motion.figure,
  span: motion.span,
} as const

type Props = {
  children: ReactNode
  className?: string
  /** Retard en secondes — utiliser index * STAGGER pour une cascade. */
  delay?: number
  /**
   * `rise` : opacite + 12px, pour du contenu courant.
   * `mask` : le texte monte derriere un cache, reserve aux titres.
   */
  variant?: 'rise' | 'mask'
  as?: Tag
}

/**
 * Revele son contenu a l'entree dans le viewport, une seule fois.
 * Sous prefers-reduced-motion, seule l'opacite subsiste : aucun deplacement,
 * aucun cache — et jamais de scale, qui ferait vibrer le texte.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  variant = 'rise',
  as = 'div',
}: Props) {
  const reduceMotion = useReducedMotion()
  const Tag = MOTION[as]

  if (reduceMotion) {
    return (
      <Tag
        className={className}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.2, delay }}
      >
        {children}
      </Tag>
    )
  }

  if (variant === 'mask') {
    // Cache par debordement. L'etat est pilote par le PARENT : l'enfant est
    // translate hors du cadre, donc l'IntersectionObserver le croirait
    // invisible et ne declencherait jamais la revelation.
    return (
      <Tag
        className={className}
        // Marge haute ET basse : sans la premiere, le cache ecrete les
        // accents des capitales (A grave, E aigu) ; sans la seconde, les
        // jambages. Les marges negatives annulent l'effet sur la mise en page.
        style={{
          overflow: 'hidden',
          paddingTop: '0.18em',
          marginTop: '-0.18em',
          paddingBottom: '0.14em',
          marginBottom: '-0.14em',
        }}
        initial="masque"
        whileInView="revele"
        viewport={VIEWPORT}
      >
        <motion.span
          style={{ display: 'block', willChange: 'transform' }}
          variants={{ masque: { y: '110%' }, revele: { y: '0%' } }}
          transition={{ duration: DUR_REVEAL, delay, ease: EASE_ENTRANCE }}
        >
          {children}
        </motion.span>
      </Tag>
    )
  }

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: DUR_SLOW, delay, ease: EASE_ENTRANCE }}
    >
      {children}
    </Tag>
  )
}

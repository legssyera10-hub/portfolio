import Reveal from '../animations/Reveal'
import { STAGGER } from '../../lib/motion'

type Props = {
  /** Numero de section affiche en mono, ex. 1 -> "01". */
  index: number
  /** Intitule court ; omis quand il ferait doublon avec le titre. */
  eyebrow?: string
  title: string
  subtitle?: string
}

/**
 * En-tete de section editorial : numero + intitule en mono, filet pleine
 * largeur, puis le titre a gauche et le chapo a droite.
 * Remplace les six en-tetes centres identiques de l'ancienne version.
 */
export default function SectionHeader({ index, eyebrow, title, subtitle }: Props) {
  return (
    <header className="mb-7">
      <Reveal>
        <p className="label-mono">
          <span className="text-accent">{String(index).padStart(2, '0')}</span>
          {eyebrow && (
            <>
              <span aria-hidden="true"> — </span>
              {eyebrow}
            </>
          )}
        </p>
      </Reveal>

      <Reveal delay={STAGGER}>
        <hr className="rule mt-3" />
      </Reveal>

      <div className="mt-5 grid gap-4 md:grid-cols-12 md:gap-5">
        <Reveal variant="mask" delay={STAGGER * 2} className="md:col-span-7">
          <h2 className="text-3xl tracking-display">{title}</h2>
        </Reveal>

        {subtitle && (
          <Reveal delay={STAGGER * 3} className="md:col-span-5 md:col-start-8 md:self-end">
            <p className="text-text-secondary">{subtitle}</p>
          </Reveal>
        )}
      </div>
    </header>
  )
}

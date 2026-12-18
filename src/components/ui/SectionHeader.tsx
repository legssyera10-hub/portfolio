import Reveal from '../animations/Reveal'

type Props = {
  title: string
}

/**
 * En-tete de station : le titre seul, elargi.
 * Pas d'intitule ni de numero : la ligne de navigation situe deja la section.
 */
export default function SectionHeader({ title }: Props) {
  return (
    <header className="mb-8">
      <Reveal variant="mask">
        <h2 className="display text-2xl">{title}</h2>
      </Reveal>
    </header>
  )
}

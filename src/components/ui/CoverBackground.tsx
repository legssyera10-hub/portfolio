export type Cover = {
  /** Version large, servie a partir de 768px. */
  wide: string
  /** Recadrage sur le sujet de la photo, pour les cartes hautes et etroites. */
  mobile: string
  /**
   * Voile sur la photo. `soft` : photo deja assombrie a la source.
   * `none` : image concue sombre, que le voile eteindrait. Complet par defaut.
   */
  scrim?: 'soft' | 'none'
}

/**
 * Photo de fond d'une carte, sous un voile sombre (.cover-scrim) sauf
 * indication contraire.
 * La carte parente doit porter COVER_CARD_CLASS : elle passe en palette
 * sombre et cree le contexte d'empilement qui garde la photo sous le texte.
 */
export default function CoverBackground({ cover }: { cover: Cover }) {
  return (
    <>
      <picture aria-hidden="true" className="absolute inset-0 -z-10">
        <source media="(min-width: 768px)" srcSet={cover.wide} />
        <img
          src={cover.mobile}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center md:object-right"
        />
      </picture>
      {cover.scrim !== 'none' && (
        <span
          aria-hidden="true"
          className={`absolute inset-0 -z-10 ${cover.scrim === 'soft' ? 'cover-scrim-soft' : 'cover-scrim'}`}
        />
      )}
    </>
  )
}

// Avec une photo, la carte passe en palette sombre (classe .dark) : le texte
// reste lisible sur l'image quel que soit le theme du site. text-text
// recalcule la couleur heritee, figee sinon a celle du body.
export const COVER_CARD_CLASS = 'dark relative isolate overflow-hidden text-text'

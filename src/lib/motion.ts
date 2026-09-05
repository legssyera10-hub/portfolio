/**
 * Constantes de mouvement, alignees sur les tokens de src/styles/tokens.css.
 * Framer Motion exige des valeurs JS : ce fichier est le seul endroit ou
 * elles sont redeclarees, pour qu'elles ne divergent jamais du CSS.
 */
export const EASE_ENTRANCE: [number, number, number, number] = [0.16, 1, 0.3, 1]
export const EASE_OUT: [number, number, number, number] = [0.4, 0, 0.2, 1]

export const DUR_FAST = 0.16
export const DUR_BASE = 0.22
export const DUR_SLOW = 0.32
export const DUR_REVEAL = 0.42

/** Decalage entre deux elements d'une meme cascade. */
export const STAGGER = 0.06

/** Viewport commun a toutes les revelations au defilement. */
export const VIEWPORT = { once: true, amount: 0.2, margin: '0px 0px -8% 0px' } as const

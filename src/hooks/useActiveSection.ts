import { useEffect, useState } from 'react'

export type SectionProgress = {
  /** Identifiant de la section actuellement lue. */
  active: string | null
  /** Position de lecture le long de la ligne, de 0 (premiere station) a 1 (derniere). */
  progress: number
}

/**
 * Suit la lecture le long de la page, station par station.
 *
 * On retient la derniere section dont le haut est passe la ligne de lecture,
 * plutot que celle qui occupe le plus de place : un observateur par ratio
 * echoue sur la derniere section de la page, qui ne peut jamais remplir la
 * zone d'observation.
 *
 * La progression interpole a l'interieur de la section courante : la ligne
 * se remplit en continu entre deux stations au lieu de sauter de l'une a
 * l'autre.
 */
export default function useActiveSection(ids: readonly string[]): SectionProgress {
  const [state, setState] = useState<SectionProgress>({ active: null, progress: 0 })
  const key = ids.join(',')

  useEffect(() => {
    if (!ids.length) {
      setState({ active: null, progress: 0 })
      return
    }

    let frame = 0

    const compute = () => {
      frame = 0
      const readingLine = window.scrollY + window.innerHeight * 0.3
      const doc = document.documentElement
      const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 2

      const tops = ids
        .map((id) => {
          const el = document.getElementById(id)
          return el ? { id, top: el.getBoundingClientRect().top + window.scrollY } : null
        })
        .filter((s): s is { id: string; top: number } => s !== null)

      if (!tops.length) return

      const last = tops.length - 1
      if (atBottom) {
        setState({ active: tops[last].id, progress: 1 })
        return
      }

      let index = -1
      for (let i = 0; i < tops.length; i++) {
        if (tops[i].top <= readingLine) index = i
      }

      if (index < 0) {
        setState({ active: null, progress: 0 })
        return
      }

      let fraction = 0
      if (index < last) {
        const span = tops[index + 1].top - tops[index].top
        fraction = span > 0 ? Math.min(1, (readingLine - tops[index].top) / span) : 0
      }

      setState({
        active: tops[index].id,
        progress: last > 0 ? Math.min(1, (index + fraction) / last) : 1,
      })
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(compute)
    }

    compute()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  return state
}

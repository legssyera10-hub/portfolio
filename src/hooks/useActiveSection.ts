import { useEffect, useState } from 'react'

/**
 * Renvoie l'identifiant de la section actuellement lue.
 *
 * Remplace la detection d'etat actif de NavLink, qui marquait les sept liens
 * comme actifs simultanement puisqu'ils partagent tous le meme pathname.
 *
 * On retient la derniere section dont le haut est passe la ligne de lecture,
 * plutot que celle qui occupe le plus de place : un observateur par ratio
 * echoue sur la derniere section de la page, qui ne peut jamais remplir la
 * zone d'observation.
 */
export default function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null)
  const key = ids.join(',')

  useEffect(() => {
    if (!ids.length) {
      setActive(null)
      return
    }

    let frame = 0

    const compute = () => {
      frame = 0
      const readingLine = window.scrollY + window.innerHeight * 0.3
      const doc = document.documentElement
      const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 2

      let current: string | null = null
      let lastPresent: string | null = null

      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        lastPresent = id
        if (el.getBoundingClientRect().top + window.scrollY <= readingLine) current = id
      }

      // En bas de page, la derniere section est forcement celle qu'on lit
      setActive(atBottom ? lastPresent : current)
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

  return active
}

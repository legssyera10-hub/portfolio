import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { Project } from '../data/projects'
import { Lang, pickLocalized } from '../utils/locale'
import { DUR_BASE, EASE_OUT } from '../lib/motion'
import PipelineCover from './ui/PipelineCover'

type Props = {
  project: Project | null
  lang: Lang
  onClose: () => void
}

export default function ProjectModal({ project, lang, onClose }: Props) {
  const { t } = useTranslation()
  const reduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const dialogRef = useRef<HTMLDivElement>(null)

  // onClose est recree a chaque rendu du parent. Le garder dans une ref evite
  // que l'effet ci-dessous ne se rejoue : il recapturerait alors l'element a
  // refocaliser, qui serait le bouton de fermeture de la modale elle-meme.
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  })

  const images = useMemo(() => {
    if (!project) return []
    const list = [project.image, ...(project.screenshots ?? [])].filter(Boolean) as string[]
    return Array.from(new Set(list))
  }, [project])

  const next = () => setIndex((i) => (images.length ? (i + 1) % images.length : 0))
  const prev = () => setIndex((i) => (images.length ? (i - 1 + images.length) % images.length : 0))

  useEffect(() => {
    if (!project) return

    setIndex(0)
    const elementARefocaliser = document.activeElement as HTMLElement | null
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    const total = images.length

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onCloseRef.current()
        return
      }
      if (total > 1) {
        if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % total)
        if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + total) % total)
      }
      if (e.key !== 'Tab' || !dialogRef.current) return

      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      )
      if (!focusables.length) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    dialogRef.current?.querySelector<HTMLElement>('button')?.focus()

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = overflow
      elementARefocaliser?.focus()
    }
    // Une seule dependance : le projet affiche.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project])

  const title = project ? pickLocalized(project.title, lang) : ''
  const description = project
    ? pickLocalized(project.longDescription || project.description, lang)
    : ''

  // Rendue dans un portail : un contexte d'empilement cree par une section
  // (transform des revelations au defilement) emprisonnerait la modale sous
  // l'en-tete.
  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-50 overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: DUR_BASE, ease: EASE_OUT }}
        >
          <div
            className="fixed inset-0 bg-text/40 backdrop-blur-[2px]"
            onClick={onClose}
            aria-hidden="true"
          />

          <div className="relative flex min-h-full items-start justify-center p-4 md:p-6">
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modale-projet-titre"
              className="w-full max-w-[64rem] overflow-hidden rounded-md border border-border bg-surface shadow-overlay"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: DUR_BASE, ease: EASE_OUT }}
            >
              <div className="flex items-start justify-between gap-5 border-b border-border px-5 py-4">
                <div>
                  <p className="label-mono">{t(`projects.categoryLabels.${project.category}`)}</p>
                  <h2
                    id="modale-projet-titre"
                    className="title mt-1 text-lg"
                  >
                    {title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t('projectModal.close')}
                  className="control shrink-0"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              {images.length > 0 && (
                <div className="px-5 pt-5">
                  <div className="plate relative overflow-hidden">
                    <img
                      src={images[index]}
                      alt={title}
                      width={1400}
                      height={875}
                      decoding="async"
                      className="max-h-[60vh] w-full bg-surface-raised object-contain"
                    />
                    {images.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={prev}
                          aria-label={t('projectModal.prev')}
                          className="control absolute left-3 top-1/2 -translate-y-1/2"
                        >
                          <ChevronLeft size={18} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={next}
                          aria-label={t('projectModal.next')}
                          className="control absolute right-3 top-1/2 -translate-y-1/2"
                        >
                          <ChevronRight size={18} aria-hidden="true" />
                        </button>
                      </>
                    )}
                  </div>

                  {images.length > 1 && (
                    <p className="label-mono mt-3" aria-live="polite">
                      {index + 1} / {images.length}
                    </p>
                  )}
                </div>
              )}

              {images.length === 0 && project.pipeline && (
                <div className="px-5 pt-5">
                  <div className="plate">
                    <PipelineCover steps={project.pipeline} caption={t('projects.noImage')} />
                  </div>
                </div>
              )}

              <div className="grid gap-5 px-5 py-5 md:grid-cols-12 md:gap-6">
                <div className="md:col-span-7">
                  <h3 className="label-mono">{t('projectModal.description')}</h3>
                  <p className="mt-3 max-w-measure text-text-secondary">{description}</p>

                  {(project.github || project.demo) && (
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-secondary"
                        >
                          {t('projects.buttons.code')}
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      )}
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-primary"
                        >
                          {t('projects.buttons.demo')}
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <div className="md:col-span-4 md:col-start-9">
                  <h3 className="label-mono">{t('projectModal.tech')}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <li key={tech} className="tag bg-bg">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}

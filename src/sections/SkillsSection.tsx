import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { skills, SkillCategory } from '../data/skills'
import Reveal from '../components/animations/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import { DUR_BASE, EASE_OUT, STAGGER } from '../lib/motion'

type Filter = 'all' | SkillCategory
const FILTERS: Filter[] = ['all', 'frontend', 'backend', 'databases', 'ai', 'devops', 'tools']
const CATEGORIES: SkillCategory[] = ['frontend', 'backend', 'databases', 'ai', 'devops', 'tools']

export default function SkillsSection() {
  const { t } = useTranslation()
  const reduceMotion = useReducedMotion()
  const [filter, setFilter] = useState<Filter>('all')

  // Groupe par categorie : la densite raconte quelque chose, contrairement
  // a 22 cartes de poids strictement identique.
  const groups = useMemo(
    () =>
      CATEGORIES.filter((c) => filter === 'all' || filter === c).map((category) => ({
        category,
        items: skills.filter((s) => s.category === category),
      })),
    [filter]
  )

  return (
    <section id="skills" className="above-grain border-b border-border py-section-y">
      <div className="container-page">
        <SectionHeader
          index={2}
          eyebrow={t('nav.skills')}
          title={t('skills.title')}
          subtitle={t('skills.subtitle')}
        />

        <Reveal>
          <div role="group" aria-label={t('skills.title')} className="flex flex-wrap gap-x-5 gap-y-2">
            {FILTERS.map((c) => {
              const isActive = filter === c
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setFilter(c)}
                  aria-pressed={isActive}
                  className={`border-b py-1 text-sm transition-colors duration-fast ease-out hover:text-accent ${
                    isActive ? 'border-accent text-accent' : 'border-transparent text-text-secondary'
                  }`}
                >
                  {t(`skills.filters.${c}`)}
                </button>
              )
            })}
          </div>
        </Reveal>

        <div className="mt-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={filter}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: DUR_BASE, ease: EASE_OUT }}
            >
              {groups.map((group) => (
                <div
                  key={group.category}
                  className="grid gap-3 border-t border-border py-5 md:grid-cols-12 md:gap-5"
                >
                  <h3 className="label-mono md:col-span-3">
                    {t(`skills.categoryLabels.${group.category}`)}
                  </h3>
                  <ul className="flex flex-wrap gap-x-6 gap-y-3 md:col-span-9">
                    {group.items.map((skill, i) => (
                      <Reveal key={skill.name} as="li" delay={i * (STAGGER / 2)}>
                        <span className="text-text">{skill.name}</span>
                      </Reveal>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

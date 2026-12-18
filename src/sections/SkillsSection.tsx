import { useTranslation } from 'react-i18next'
import { skills, SkillCategory } from '../data/skills'
import Reveal from '../components/animations/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import { STAGGER } from '../lib/motion'

// Le coeur de metier d'abord : l'IA et la donnee, puis ce qui les sert
const CATEGORIES: SkillCategory[] = ['ml', 'bigdata', 'analytics', 'languages', 'databases', 'mlops']

export default function SkillsSection() {
  const { t } = useTranslation()

  const groups = CATEGORIES.map((category) => ({
    category,
    items: skills.filter((s) => s.category === category),
  })).filter((g) => g.items.length > 0)

  return (
    <section id="skills" className="station">
      <SectionHeader title={t('skills.title')} />

      {/* Un schema : une ligne par domaine, le volume de chaque domaine en mono */}
      <dl className="panel divide-y divide-border">
        {groups.map((group, i) => (
          // Le div anime est l'enfant direct de <dl> : seul conteneur autorise
          <Reveal
            key={group.category}
            delay={i * (STAGGER / 2)}
            className="grid gap-3 px-5 py-4 md:grid-cols-12 md:items-center md:gap-6 md:px-6"
          >
            <dt className="flex items-baseline justify-between gap-3 md:col-span-3">
              <span className="title text-base">
                {t(`skills.categoryLabels.${group.category}`)}
              </span>
              <span className="font-mono text-2xs text-text-secondary">
                {String(group.items.length).padStart(2, '0')}
              </span>
            </dt>
            <dd className="md:col-span-9">
              <ul className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li key={skill.name} className="tag bg-bg">
                    {skill.name}
                  </li>
                ))}
              </ul>
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  )
}

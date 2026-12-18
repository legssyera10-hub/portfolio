export type Lang = 'fr' | 'en'

export type Localized<T = string> = {
  fr: T
  en: T
}

export function resolveLang(input?: string | null): Lang {
  if (!input) return 'fr'
  return input.startsWith('en') ? 'en' : 'fr'
}

export function pickLocalized<T>(value: T | Localized<T>, lang: Lang): T {
  if (typeof value === 'object' && value !== null && 'fr' in (value as any) && 'en' in (value as any)) {
    const obj = value as Localized<T>
    return (obj as any)[lang] ?? obj.fr
  }
  return value as T
}

const MONTHS: Record<Lang, string[]> = {
  fr: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
}

// Abreviations rencontrees dans les donnees, en francais comme en anglais
const MONTH_PATTERNS = [
  /^jan/i, /^f[eé]v|^feb/i, /^mar/i, /^avr|^apr/i, /^mai|^may/i, /^juin|^jun/i,
  /^juil|^jul/i, /^ao[uû]|^aug/i, /^sep/i, /^oct/i, /^nov/i, /^d[eé]c/i,
]

const ONGOING = /^(present|en cours|aujourd'hui)$/i

function formatBound(bound: string, lang: Lang) {
  const value = bound.trim()
  if (ONGOING.test(value)) return lang === 'fr' ? "aujourd'hui" : 'present'
  return value.replace(/^([A-Za-zÀ-ÿ]+)\.?/, (word) => {
    const index = MONTH_PATTERNS.findIndex((p) => p.test(word))
    return index < 0 ? word : MONTHS[lang][index]
  })
}

/** Decoupe une periode des donnees ("fév 2026 - Present") en bornes localisees. */
export function periodBounds(period: string, lang: Lang) {
  const [start, end] = period.split(/\s+-\s+/)
  return {
    start: formatBound(start, lang),
    end: end ? formatBound(end, lang) : null,
    ongoing: end ? ONGOING.test(end.trim()) : false,
  }
}

/** Periode localisee, bornes separees par un tiret demi-cadratin. */
export function formatPeriod(period: string, lang: Lang) {
  const { start, end } = periodBounds(period, lang)
  return end ? `${start} – ${end}` : start
}

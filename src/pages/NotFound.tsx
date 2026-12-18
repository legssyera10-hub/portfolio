import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  const { t } = useTranslation()
  return (
    <section className="py-section-y-lg">
      <p className="label-mono flex items-center gap-3">
        <span aria-hidden="true" className="node" />
        404
      </p>
      <h1 className="display mt-5 text-4xl">{t('notFound.title')}</h1>
      <p className="mt-4 max-w-measure text-text-secondary">{t('notFound.text')}</p>
      <Link to="/" className="btn btn-primary mt-7">
        <ArrowLeft size={15} aria-hidden="true" />
        {t('notFound.back')}
      </Link>
    </section>
  )
}

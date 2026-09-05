import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  const { t } = useTranslation()
  return (
    <section className="above-grain py-section-y-lg">
      <div className="container-page">
        <p className="label-mono text-accent">404</p>
        <hr className="rule mt-3" />
        <h1 className="mt-5 text-3xl tracking-display">{t('notFound.title')}</h1>
        <p className="mt-4 max-w-measure text-text-secondary">{t('notFound.text')}</p>
        <Link to="/" className="btn btn-secondary mt-7">
          <ArrowLeft size={15} aria-hidden="true" />
          {t('notFound.back')}
        </Link>
      </div>
    </section>
  )
}

import { useId } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import emailjs from '@emailjs/browser'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight, Loader2 } from 'lucide-react'
import { profile } from '../data/profile'
import Reveal from '../components/animations/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import { STAGGER } from '../lib/motion'
import { pickLocalized, resolveLang } from '../utils/locale'

type FormData = { name: string; email: string; subject: string; message: string }

export default function ContactSection() {
  const { t, i18n } = useTranslation()
  const lang = resolveLang(i18n.language)
  const uid = useId()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>()

  const onSubmit = async (data: FormData) => {
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined

    if (!serviceId || !templateId || !publicKey) {
      toast.error(t('contact.toast.missingConfig'))
      return
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: data.name,
          from_email: data.email,
          subject: data.subject,
          message: data.message,
          to_email: profile.email,
        },
        { publicKey }
      )
      toast.success(t('contact.toast.success'))
      reset()
    } catch (err) {
      console.error('EmailJS error:', err)
      toast.error(t('contact.toast.error'))
    }
  }

  const availability = pickLocalized(profile.availability, lang)
  const location = pickLocalized(profile.location, lang)
  const telHref = `tel:${profile.phone.replace(/^0/, '+212').replace(/\s+/g, '')}`

  const details = [
    { label: t('contact.info.email'), value: profile.email, href: `mailto:${profile.email}` },
    { label: t('contact.info.phone'), value: profile.phone, href: telHref },
    { label: t('contact.info.location'), value: location, href: null },
  ]

  const socials = [
    { label: 'LinkedIn', href: profile.social.linkedin },
    { label: 'GitHub', href: profile.social.github },
    { label: t('contact.info.email'), href: `mailto:${profile.email}` },
  ]

  const fields = [
    { name: 'name' as const, type: 'text', autoComplete: 'name' },
    { name: 'email' as const, type: 'email', autoComplete: 'email' },
    { name: 'subject' as const, type: 'text', autoComplete: 'off' },
  ]

  return (
    <section id="contact" className="above-grain border-b border-border py-section-y">
      <div className="container-page">
        <SectionHeader
          index={6}
          eyebrow={t('nav.contact')}
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
        />

        <div className="grid gap-7 md:grid-cols-12 md:gap-6">
          {/* Coordonnees */}
          <div className="md:col-span-5">
            <dl>
              {details.map((d, i) => (
                <Reveal key={d.label} delay={i * STAGGER}>
                  <div className="grid grid-cols-3 gap-4 border-t border-border py-4">
                    <dt className="label-mono">{d.label}</dt>
                    <dd className="col-span-2 break-words">
                      {d.href ? (
                        <a href={d.href} className="link-underline text-sm">
                          {d.value}
                        </a>
                      ) : (
                        <span className="text-sm">{d.value}</span>
                      )}
                    </dd>
                  </div>
                </Reveal>
              ))}

              <Reveal delay={STAGGER * 3}>
                <div className="grid grid-cols-3 gap-4 border-y border-border py-4">
                  <dt className="label-mono">{t('contact.info.availability')}</dt>
                  <dd className="col-span-2 flex items-start gap-3 text-sm">
                    <span
                      aria-hidden="true"
                      className="mt-2 inline-block h-2 w-2 shrink-0 rounded-full bg-accent"
                    />
                    {availability}
                  </dd>
                </div>
              </Reveal>
            </dl>

            <Reveal delay={STAGGER * 4}>
              <div className="mt-6">
                <h3 className="label-mono">{t('contact.info.social')}</h3>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                  {socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        {...(s.href.startsWith('http')
                          ? { target: '_blank', rel: 'noreferrer' }
                          : {})}
                        className="link-underline inline-flex items-center gap-1 text-sm"
                      >
                        {s.label}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Formulaire */}
          <Reveal delay={STAGGER * 2} className="md:col-span-6 md:col-start-7">
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5">
              {fields.map((field) => {
                const id = `${uid}-${field.name}`
                const errorId = `${id}-erreur`
                const hasError = Boolean(errors[field.name])
                return (
                  <div key={field.name}>
                    <label htmlFor={id} className="label-mono block">
                      {t(`contact.form.${field.name}`)}
                      <span aria-hidden="true" className="text-accent"> *</span>
                    </label>
                    <input
                      id={id}
                      type={field.type}
                      autoComplete={field.autoComplete}
                      aria-required="true"
                      aria-invalid={hasError}
                      aria-describedby={hasError ? errorId : undefined}
                      placeholder={t(`contact.form.${field.name}Placeholder`)}
                      {...register(field.name, { required: true })}
                      className="field mt-2"
                    />
                    {hasError && (
                      <p id={errorId} role="alert" className="mt-2 text-sm text-danger">
                        {t('contact.form.required', { field: t(`contact.form.${field.name}`) })}
                      </p>
                    )}
                  </div>
                )
              })}

              <div>
                <label htmlFor={`${uid}-message`} className="label-mono block">
                  {t('contact.form.message')}
                  <span aria-hidden="true" className="text-accent"> *</span>
                </label>
                <textarea
                  id={`${uid}-message`}
                  rows={6}
                  aria-required="true"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? `${uid}-message-erreur` : undefined}
                  placeholder={t('contact.form.messagePlaceholder')}
                  {...register('message', { required: true })}
                  className="field mt-2 resize-y"
                />
                {errors.message && (
                  <p id={`${uid}-message-erreur`} role="alert" className="mt-2 text-sm text-danger">
                    {t('contact.form.required', { field: t('contact.form.message') })}
                  </p>
                )}
              </div>

              <div>
                <button type="submit" disabled={isSubmitting} className="btn btn-primary">
                  {isSubmitting && (
                    <Loader2 size={15} aria-hidden="true" className="animate-spin" />
                  )}
                  {isSubmitting ? t('contact.form.sending') : t('contact.form.send')}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

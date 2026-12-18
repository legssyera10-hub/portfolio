type Props = {
  steps: string[]
  caption: string
}

/**
 * Couverture d'un projet sans interface : ses etapes de traitement,
 * dessinees comme les stations de la ligne de navigation.
 */
export default function PipelineCover({ steps, caption }: Props) {
  const last = steps.length - 1

  return (
    <span className="flex aspect-[16/10] w-full flex-col justify-center gap-6 bg-surface-raised px-6 md:px-8">
      <span className="relative flex items-start justify-between">
        <span aria-hidden="true" className="absolute inset-x-[5px] top-[4px] h-[3px] rounded-full bg-accent" />
        {steps.map((step, i) => (
          <span
            key={step}
            className={`relative flex flex-col gap-3 ${
              i === 0 ? 'items-start' : i === last ? 'items-end' : 'items-center'
            }`}
          >
            <span
              aria-hidden="true"
              className={`node ${i < last ? 'node-done' : 'node-active'}`}
            />
            <span className="font-mono text-xs text-text">{step}</span>
          </span>
        ))}
      </span>
      <span className="label-mono">{caption}</span>
    </span>
  )
}

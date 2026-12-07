import type { ReactNode } from 'react'

type Props = {
  id: string
  index: number
  title: string
  subtitle?: string
  muted?: boolean
  children: ReactNode
}

/** Bloco de seção com rótulo numerado ("01 / Sobre"), título e subtítulo opcional. */
export default function Section({ id, index, title, subtitle, muted, children }: Props) {
  return (
    <section id={id} className={muted ? 'section section--muted' : 'section'} aria-labelledby={`${id}-title`}>
      <div className="container">
        <header className="section__header">
          <p className="section__label">{String(index).padStart(2, '0')}</p>
          <h2 id={`${id}-title`}>{title}</h2>
          {subtitle && <p className="section__subtitle">{subtitle}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}

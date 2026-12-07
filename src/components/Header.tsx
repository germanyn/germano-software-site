import { useEffect, useState } from 'react'
import { company, links } from '../content'

export type NavItem = { id: string; label: string }

type Props = {
  items: NavItem[]
  active: string | null
}

/** Links em linha no desktop; em telas estreitas vão para um menu aberto pelo botão. */
export default function Header({ items, active }: Props) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className="topbar" data-open={open || undefined}>
      <div className="container topbar__inner">
        <a href="#top" className="brand" onClick={close}>
          <span className="brand__mark" aria-hidden>
            GS
          </span>
          {company.name}
        </a>
        <nav id="nav-menu" className="nav" aria-label="Seções">
          <ul>
            {items.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={close}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a href={links.email} className="button button--primary nav__cta" onClick={close}>
            Fale comigo
          </a>
        </nav>
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="nav-menu"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen(value => !value)}
        >
          <span aria-hidden>{open ? '✕' : '☰'}</span>
        </button>
      </div>
    </header>
  )
}

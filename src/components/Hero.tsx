import { company, contact, links } from '../content'

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container">
        <p className="hero__kicker">Engenharia de soluções para empresas</p>
        <h1 id="hero-title">{company.name}</h1>
        <p className="hero__tagline">{company.tagline}</p>
        <p className="hero__lead">
          Integrações com sistemas legados, sistemas sob medida, modernização de arquitetura e cloud, com um
          engenheiro sênior responsável do diagnóstico à implantação.
        </p>
        <div className="hero__actions">
          <a href={links.email} className="button button--primary">
            Enviar e-mail
          </a>
          <a href={links.whatsapp} className="button button--ghost" target="_blank" rel="noopener noreferrer">
            WhatsApp {contact.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  )
}

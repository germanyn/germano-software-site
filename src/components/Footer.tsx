import { company, contact, links } from '../content'

export default function Footer() {
  return (
    <footer id="contato" className="footer" aria-labelledby="contato-title">
      <div className="container">
        <div className="footer__cta">
          <div>
            <h2 id="contato-title">Vamos conversar sobre o seu projeto?</h2>
            <p>Conte o problema; a resposta vem do próprio engenheiro que vai resolvê-lo.</p>
          </div>
          <div className="hero__actions">
            <a href={links.email} className="button button--primary">
              Enviar e-mail
            </a>
            <a href={links.whatsapp} className="button button--ghost" target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </div>
        </div>
        <dl className="footer__grid">
          <div>
            <dt>E-mail</dt>
            <dd>
              <a href={links.email}>{contact.email}</a>
            </dd>
          </div>
          <div>
            <dt>Telefone / WhatsApp</dt>
            <dd>
              <a href={links.phone}>{contact.phoneDisplay}</a>
            </dd>
          </div>
          <div>
            <dt>LinkedIn</dt>
            <dd>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                {contact.linkedinDisplay}
              </a>
            </dd>
          </div>
          <div>
            <dt>Portfólio do fundador</dt>
            <dd>
              <a href={contact.portfolio} target="_blank" rel="noopener noreferrer">
                {contact.portfolioDisplay}
              </a>
            </dd>
          </div>
        </dl>
        <p className="footer__legal">
          © {new Date().getFullYear()} {company.name} · CNPJ {company.cnpj}
        </p>
      </div>
    </footer>
  )
}

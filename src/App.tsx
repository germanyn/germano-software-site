import { useEffect, useState } from 'react'
import Footer from './components/Footer'
import Header, { type NavItem } from './components/Header'
import Hero from './components/Hero'
import Section from './components/Section'
import { cases, company, engagements, solutions, stack, steps, yearsSince } from './content'

const navItems: NavItem[] = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'solucoes', label: 'Soluções' },
  { id: 'como-funciona', label: 'Como funciona' },
  { id: 'cases', label: 'Cases' },
  { id: 'stack', label: 'Stack' },
  { id: 'contratacao', label: 'Contratação' },
]

/** Seção visível no momento, para destacar o link no menu (mesma abordagem do portfólio). */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries.filter(entry => entry.isIntersecting)
        if (visible.length) setActive(visible[0].target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach(id => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })
    return () => observer.disconnect()
  }, [ids])

  return active
}

const sectionIds = [...navItems.map(({ id }) => id), 'contato']

export default function App() {
  const active = useActiveSection(sectionIds)
  const years = yearsSince(company.careerStart)

  return (
    <>
      <a href="#main" className="skip-link">
        Pular para o conteúdo
      </a>
      <Header items={navItems} active={active} />
      <main id="main">
        <Hero />

        <Section id="sobre" index={1} title="Sobre">
          <div className="about">
            <p className="about__lead">
              Empresa de {company.founder}, engenheiro de soluções com {years} anos de experiência no Brasil e nos
              EUA.
            </p>
            <p>Um só responsável, sem ruídos, do diagnóstico à implantação.</p>
          </div>
        </Section>

        <Section id="solucoes" index={2} title="Soluções" muted>
          <ul className="grid grid--3">
            {solutions.map(({ title, text }) => (
              <li key={title} className="card">
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="como-funciona" index={3} title="Como funciona">
          <ol className="steps">
            {steps.map(({ title, text }, i) => (
              <li key={title} className="step">
                <span className="step__number" aria-hidden>
                  {i + 1}
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section
          id="cases"
          index={4}
          title="Cases"
          subtitle="Projetos conduzidos pelo fundador, como prestador de serviço ou em times de produto."
          muted
        >
          <ul className="grid grid--2">
            {cases.map(({ title, text, tags }) => (
              <li key={title} className="card">
                <h3>{title}</h3>
                <p>{text}</p>
                {tags && (
                  <ul className="tags" aria-label="Tecnologias e temas">
                    {tags.map(tag => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="stack" index={5} title="Stack">
          <ul className="tags tags--large">
            {stack.map(name => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </Section>

        <Section id="contratacao" index={6} title="Contratação" muted>
          <ul className="grid grid--4">
            {engagements.map(({ title, text }) => (
              <li key={title} className="card">
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </Section>
      </main>
      <Footer />
    </>
  )
}

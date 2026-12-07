// Todo o texto e os dados do site ficam aqui. Edite este arquivo para mudar o conteúdo.

export const company = {
  name: 'Germano Software',
  founder: 'Germano Gascho',
  cnpj: '70.021.510/0001-20',
  tagline: 'Software sob medida, entrega rápida com IA',
  // Início da carreira: usado para calcular os anos de experiência (mesma data do portfólio).
  careerStart: '2017-04-01',
}

export const contact = {
  email: 'germanogascho@gmail.com',
  phoneDisplay: '+55 (47) 99601-1813',
  phoneE164: '+5547996011813',
  linkedin: 'https://www.linkedin.com/in/germano-gascho-72ba98136/',
  linkedinDisplay: 'linkedin.com/in/germano-gascho-72ba98136',
  portfolio: 'https://germanyn.github.io/react-portfolio/',
  portfolioDisplay: 'germanyn.github.io/react-portfolio',
}

export const links = {
  email: `mailto:${contact.email}`,
  whatsapp: `https://wa.me/${contact.phoneE164.replace('+', '')}`,
  phone: `tel:${contact.phoneE164}`,
}

/** Anos completos desde uma data ISO (AAAA-MM-DD), em horário local. Reaproveitado do portfólio. */
export function yearsSince(isoDate: string, now = new Date()) {
  const [year, month, day] = isoDate.split('-').map(Number)
  let years = now.getFullYear() - year
  if (now < new Date(now.getFullYear(), month - 1, day)) years--
  return years
}

export type Item = { title: string; text: string }

export const solutions: Item[] = [
  {
    title: 'Integração com sistemas legados',
    text: 'APIs REST, GraphQL ou MCP (para agentes de IA) entre sistemas existentes e aplicações novas.',
  },
  {
    title: 'Desenvolvimento acelerado com IA',
    text: 'Claude Code e agentes de IA no dia a dia do desenvolvimento, sempre com revisão humana.',
  },
  {
    title: 'Sistemas sob medida',
    text: 'Aplicações web, PWAs e portais de clientes.',
  },
  {
    title: 'Modernização e arquitetura',
    text: 'Micro-frontends, microsserviços e serverless.',
  },
  {
    title: 'Cloud e DevOps',
    text: 'CI/CD e Terraform na AWS e no Google Cloud.',
  },
  {
    title: 'Resgate de projetos parados',
    text: 'Diagnóstico técnico, novo cronograma e entrega.',
  },
]

export const steps: Item[] = [
  { title: 'Diagnóstico', text: 'Entendimento do problema, dos sistemas existentes e das restrições do negócio.' },
  { title: 'Proposta e arquitetura', text: 'Escopo, solução técnica e plano de entrega documentados antes de começar.' },
  { title: 'Implementação com testes', text: 'Desenvolvimento em ciclos curtos, com testes automatizados e revisão de código.' },
  { title: 'Implantação', text: 'Publicação em produção com pipeline de CI/CD e acompanhamento da virada.' },
  { title: 'Suporte e evolução', text: 'Correções, melhorias e novas funcionalidades depois da entrega.' },
]

export type Case = Item & { tags?: string[] }

export const cases: Case[] = [
  {
    title: 'Integração de software legado via API',
    text: 'APIs REST com customizações em sistemas legados.',
    tags: ['REST', 'Sistemas legados'],
  },
  {
    title: 'SaaS de PDV para varejo',
    text: 'Identificou a solução, refatorou partes críticas do sistema e liderou 4 engenheiros, entregando uma solução melhor em menos tempo.',
    tags: ['Refatoração', 'Liderança técnica'],
  },
  {
    title: 'Somar App',
    text: 'PWA para uma associação com 23 unidades: 88% de adesão e builds 3× mais rápidos após migração feita com IA.',
    tags: ['PWA', 'Migração com IA'],
  },
  {
    title: 'Refatoração de ERP',
    text: 'Retomada de projeto parado com Vue.js, Kotlin/Spring Boot e processo ágil; versão pronta para implantação em 2 meses.',
    tags: ['Vue.js', 'Kotlin', 'Spring Boot'],
  },
  {
    title: 'SaaS de saúde com 30 mil+ clínicas',
    text: 'Migração para micro-frontends, permitindo que 9 times trabalhem em partes do aplicativo de forma independente, com suporte a rollback e versionamento.',
    tags: ['Micro-frontends'],
  },
  {
    title: 'CRM com cadastro de 120+ campos',
    text: 'Tela complexa migrada de PHP para Vue.js, mais fluida e rápida; entregas em ciclos curtos com a diretoria.',
    tags: ['PHP', 'Vue.js'],
  },
]

export const stack = [
  'React',
  'Vue.js',
  'Next.js',
  'TypeScript',
  'Node.js',
  'Spring Boot',
  'ASP.NET',
  'REST',
  'GraphQL',
  'PostgreSQL',
  'MongoDB',
  'AWS',
  'Google Cloud',
  'Docker',
  'Terraform',
]

export const engagements: Item[] = [
  { title: 'Projeto fechado', text: 'Escopo, prazo e valor definidos na proposta.' },
  { title: 'Alocação por horas', text: 'Horas dedicadas ao seu time ou projeto, com acompanhamento das entregas.' },
  { title: 'Consultoria pontual', text: 'Análise técnica, revisão de arquitetura ou apoio em uma decisão específica.' },
  { title: 'Suporte mensal', text: 'Manutenção e evolução contínua de um sistema em produção.' },
]

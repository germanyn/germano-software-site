# Germano Software: site

Landing page institucional da Germano Software (CNPJ 70.021.510/0001-20), em português, voltada a empresas e compradores de tecnologia.

Mesma base do portfólio (`react-portfolio`): **Vite + React 19 + TypeScript**, sem roteador e sem backend. Para manter poucas dependências, o estilo é **CSS puro** (`src/index.css`, com variáveis de cor reaproveitadas do portfólio) em vez de Tailwind, e não há i18n (só pt-BR).

## Rodar e gerar o build

Requer Node 20+ (o CI usa Node 24).

```bash
npm install        # gera o package-lock.json na primeira vez (versione-o)
npm run dev        # servidor local: http://localhost:5173/germano-software-site/
npm run build      # checagem de tipos (tsc) + build de produção em dist/
npm run preview    # serve o dist/ localmente
```

Também funciona com Yarn 1 (`yarn`, `yarn dev`, `yarn build`), como no portfólio. Use um gerenciador só, para ter um lockfile só.

## Estrutura

- `src/content.ts`: **todo o texto e os dados** (contatos, soluções, etapas, cases, stack, modelos de contratação). Para mudar conteúdo, edite só este arquivo.
- `src/App.tsx`: ordem das seções e itens do menu; destaca no menu a seção visível (mesmo `useActiveSection` do portfólio).
- `src/components/`: `Header` (menu recolhível no celular, fecha com Esc), `Hero`, `Section`, `Footer` (contato).
- `src/index.css`: estilos; layout mobile-first, desktop a partir de 960px.
- Os anos de experiência são calculados a partir de `careerStart` (2017-04-01), como no portfólio, e atualizam sozinhos.

## Deploy (GitHub Pages)

`.github/workflows/deploy.yml` faz o build e publica com as actions oficiais do GitHub Pages a cada push na `main` (também dá para rodar manualmente em Actions). Ele usa `npm ci` se existir `package-lock.json`, senão `npm install`.

Configuração única no GitHub:

1. Repositório público (o Pages gratuito exige repositório público).
2. Settings → Pages → Build and deployment → Source: **GitHub Actions**.

URL esperada: https://germanyn.github.io/germano-software-site/

O `base` do Vite (`vite.config.ts`) é `/germano-software-site/` e precisa bater com o nome do repositório. Se for usar domínio próprio na raiz (ex.: `germanosoftware.com.br`), troque o padrão para `/` (ou faça o build com `BASE_PATH=/`) e adicione um arquivo `public/CNAME` com o domínio.

## Pendências e decisões em aberto

- **Lockfile**: o projeto foi escrito num ambiente sem acesso ao registro npm, então ainda não há `package-lock.json`. Rode `npm install` uma vez e faça commit do lockfile.
- **Textos de apoio** que não vieram do briefing e podem ser ajustados em `src/content.ts`, `Hero.tsx` e `Footer.tsx`: a frase de apoio do hero, as descrições curtas de cada etapa de "Como funciona", de cada modelo de contratação e a chamada do rodapé. Também as tags dos cases (tiradas do próprio texto de cada case).
- **Domínio próprio**: não configurado.
- **Imagem de compartilhamento (og:image)**: não há; o link compartilhado mostra só título e descrição.
- **Fonte**: Inter, carregada do Google Fonts (como no portfólio). Para não depender de terceiros, dá para hospedar a fonte localmente.
- **Analytics / LGPD**: nenhum rastreamento ou cookie; se for adicionar analytics, avalie aviso de privacidade.

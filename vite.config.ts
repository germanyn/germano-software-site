import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Publicado em https://germanyn.github.io/germano-software-site/ (o base precisa bater com o nome do repositório).
// Para um domínio próprio na raiz, rode o build com BASE_PATH=/ (ou troque o padrão abaixo).
const base = process.env.BASE_PATH ?? '/germano-software-site/'

export default defineConfig({
  base,
  plugins: [react()],
})

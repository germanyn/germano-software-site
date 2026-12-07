import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Publicado em https://germanyn.github.io/germano-software-site/ (o base precisa bater com o nome do repositório).
// Para um domínio próprio na raiz, troque para '/'.
export default defineConfig({
  base: '/germano-software-site/',
  plugins: [react()],
})

import { defineConfig } from 'vite'
import talwindcss from 'tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    base: './',
     build: {
    rolldownOptions: {
      input: {
        index: 'index.html',
        jeu: 'jeu.html',
        contact: 'contact.html',
      },
    },
  },
    apply: 'build',
  },
})

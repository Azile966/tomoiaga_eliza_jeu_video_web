
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },

  // Chemin nécessaire pour GitHub Pages
  base: './',

  plugins: [
    tailwindcss(),
  ],

  devtools: {
    apply: 'build',
  },

  build: {
    rolldownOptions: {
      input: {
        index: 'index.html',
        jeu: 'jeu.html',
        contact: 'contact.html',
      },
    },
  },

})

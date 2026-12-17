
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({

  // Chemin nécessaire pour GitHub Pages
  base: '/tomoiaga_eliza_jeu_video_web/',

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

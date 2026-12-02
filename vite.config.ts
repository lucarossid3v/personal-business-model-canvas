import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// base relativo: funziona su GitHub Pages sotto /<repo>/
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})

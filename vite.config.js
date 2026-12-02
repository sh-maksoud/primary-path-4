import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' lets the built site work from any folder (GitHub Pages, Netlify, local files)
export default defineConfig({
  plugins: [react()],
  base: './',
})

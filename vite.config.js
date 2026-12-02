import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Each build gets its own id. It is baked into the app and also written to version.json,
// so an open page can notice that a newer version was uploaded and reload itself.
const BUILD_ID = String(Date.now())

const versionFile = {
  name: 'version-file',
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ id: BUILD_ID }) })
  },
}

// base: './' lets the built site work from any folder (GitHub Pages, Netlify, local files)
export default defineConfig({
  plugins: [react(), versionFile],
  base: './',
  define: { __BUILD_ID__: JSON.stringify(BUILD_ID) },
})

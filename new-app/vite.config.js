import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves the site from /<repo name>/
  base: '/dswk-ai-split/',
  // Share the original app's Firebase settings (.env at the repository root)
  envDir: '..',
  envPrefix: 'REACT_APP_FIREBASE_',
  plugins: [react()],
})

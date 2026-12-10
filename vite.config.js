import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' keeps asset paths relative so the build works on GitHub Pages
// (shahu1234.github.io/portfolio) or any sub-folder host.
export default defineConfig({
  plugins: [react()],
  base: './',
  // Flat output (no sub-folders) so the build can be uploaded to GitHub
  // by simple drag-and-drop in the browser.
  build: { assetsDir: '' },
})

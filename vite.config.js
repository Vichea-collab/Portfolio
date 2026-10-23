import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // The Three.js scene is lazy-loaded after first paint, so its large chunk is expected.
    chunkSizeWarningLimit: 1100,
  },
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/chipify/projects/a3f4bda9-45dd-4cce-97f4-aeeee61b775b/preview',
  plugins: [react()],
  css: {
    // Ensure CSS is processed and injected correctly
    devSourcemap: true,
  },
  server: {
    port: 5243,
    host: true,
    strictPort: true,
    hmr: {
      // HMR will be proxied through our backend
      port: 5243,
    },
  },
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1600,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          react: ['react', 'react-dom'],
        },
      },
    },
  },
  server: {
    port: 5173,
    host: true,
    proxy: {
      /* NASA's TAP endpoint does not send CORS headers. The optional
         live refresh goes through this same-origin development proxy;
         production can set VITE_EXO_API_URL to an equivalent proxy. */
      '/nasa-exo': {
        target: 'https://exoplanetarchive.ipac.caltech.edu',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/nasa-exo/, ''),
      },
    },
  },
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
      '/reset-orders': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
      '/reset-products': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
      '/reset-categories': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
      '/update-time-order': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      }
    },
  },
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src',
      'layouts/admin': '/src/layouts/admin',
      'layouts/rtl': '/src/layouts/rtl',
      'layouts/auth': '/src/layouts/auth'
    }
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
      '/toggleActivityStatus': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
      '/toggleschedule': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
      '/uploads': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      }
    }
  }
})

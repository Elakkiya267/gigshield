import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // Forward /api calls to backend so you don't get CORS errors
    proxy: { '/api': 'http://localhost:3001' }
  }
})

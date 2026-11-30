import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  base: mode === 'production' || mode === 'pages' ? '/Sincro/' : '/',
  plugins: [react()],
  server: { proxy: { '/api': process.env.SINCRO_API_TARGET || 'http://127.0.0.1:3000' } },
}))

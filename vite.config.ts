import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/movie-watchlist-/',
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
})
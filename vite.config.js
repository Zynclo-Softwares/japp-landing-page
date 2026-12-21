import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { DOWNLOAD_API_BASE } from './src/lib/downloads.js'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: {
    proxy: {
      '^/api/downloads/latest$': {
        target: DOWNLOAD_API_BASE,
        changeOrigin: true,
        configure(proxy) {
          proxy.on('proxyReq', (request) => {
            request.removeHeader('cookie')
            request.removeHeader('authorization')
          })
        },
      },
    },
  },
});

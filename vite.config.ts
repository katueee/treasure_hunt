import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/treasure_hunt/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'たからさがし - おやつのもり',
        short_name: 'たからさがし',
        description: 'こどもむけ たからさがしゲーム',
        theme_color: '#FFF5E6',
        background_color: '#FFF5E6',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/treasure_hunt/',
        icons: [
          {
            src: '/treasure_hunt/icon-192.svg',
            sizes: '192x192',
            type: 'image/svg+xml',
          },
          {
            src: '/treasure_hunt/icon-512.svg',
            sizes: '512x512',
            type: 'image/svg+xml',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
      },
    }),
  ],
})

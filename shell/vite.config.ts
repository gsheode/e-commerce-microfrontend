import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'shell',
      filename: 'remoteEntry.js',
      remotes: {
        header: 'http://localhost:5002/assets/remoteEntry.js',
        productCatalog: 'http://localhost:5003/assets/remoteEntry.js',
        cart: 'http://localhost:5004/assets/remoteEntry.js',
        checkout: 'http://localhost:5005/assets/remoteEntry.js',
        profile: 'http://localhost:5006/assets/remoteEntry.js',
      },
      shared: ['react', 'react-dom', 'react-router-dom'],
    }),
  ],
  build: {
    target: 'esnext',
  },
  server: {
    port: 5000,
  },
})

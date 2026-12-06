import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// Dev server binds to loopback only; reach it through an SSH tunnel.
export default defineConfig({
  plugins: [react()],
  envPrefix: ['VITE_', 'REACT_APP_'],
  server: { host: '127.0.0.1', port: 5173 },
  preview: { host: '127.0.0.1', port: 5173 },
  build: { outDir: 'build', sourcemap: false },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.ts',
  },
})

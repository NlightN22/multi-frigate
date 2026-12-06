import { defineConfig } from 'vitest/config'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'

// Dev server binds to loopback only; reach it through an SSH tunnel.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      // monaco-editor >=0.5x exports map hides the deep esm path used by monaco-worker-manager
      { find: /^monaco-editor\/esm\/(.*)$/, replacement: fileURLToPath(new URL('./node_modules/monaco-editor/esm/$1', import.meta.url)) },
    ],
  },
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

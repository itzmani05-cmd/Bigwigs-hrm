/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        // Vendor code changes far less often than the app, so keeping each
        // library family in its own chunk lets browsers reuse them across
        // deploys. Charts are only reached from lazy routes, so that group
        // is fetched on demand rather than on first load.
        advancedChunks: {
          groups: [
            { name: 'react', test: /node_modules[/\\](react|react-dom|scheduler)[/\\]/ },
            { name: 'router', test: /node_modules[/\\](react-router|react-router-dom)[/\\]/ },
            { name: 'query', test: /node_modules[/\\]@tanstack[/\\]/ },
            { name: 'sentry', test: /node_modules[/\\]@sentry[/\\]/ },
            { name: 'forms', test: /node_modules[/\\](react-hook-form|@hookform|zod)[/\\]/ },
            { name: 'dnd', test: /node_modules[/\\]@dnd-kit[/\\]/ },
            { name: 'charts', test: /node_modules[/\\](recharts|d3-[^/\\]+|victory-vendor|es-toolkit)[/\\]/ },
          ],
        },
      },
    },
  },
  server: {
    port: 5133,
    strictPort: true,
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: false,
    // Typing with user-event is slow when every file runs in parallel.
    testTimeout: 15_000,
  },
})

/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv, type Plugin } from 'vite'

/**
 * @univerjs/engine-render ships ~75 text-hyphenation dictionaries (hu, nb, de-1901, ...)
 * as lazy chunks, wired up in its `PATTERN_LOADERS` table. They only load when a document
 * turns on auto-hyphenation, which the spreadsheet never does, so they would just bloat
 * the build (several MB across ~75 files). English is bundled statically and preloaded, and
 * a missing loader is handled by the library (`if (!loader) return`), so the non-English
 * entries are dropped here. Build only; dev serves the package untouched.
 */
const dropUniverHyphenationLocales = (): Plugin => ({
  name: 'drop-univer-hyphenation-locales',
  apply: 'build',
  transform(code, id) {
    if (!/@univerjs[/\\]engine-render[/\\]lib[/\\]es[/\\]index\.js$/.test(id)) return null
    const table = /const PATTERN_LOADERS = \{[\s\S]*?\n\};/.exec(code)
    if (!table) {
      this.warn('PATTERN_LOADERS not found in @univerjs/engine-render; hyphenation locales were not dropped.')
      return null
    }
    const trimmed = table[0].replace(/\n[ \t]*\["[a-z0-9-]+"\]: \(\) => import\("\.\/[^"]+"\),?/g, '')
    return { code: code.replace(table[0], trimmed), map: null }
  },
})

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Sentry settings use plain names (no VITE_ prefix, which Vercel flags). Only these
  // exact keys are copied into the bundle, so nothing else in the environment leaks.
  const env = loadEnv(mode, process.cwd(), '')
  const sentryEnv = {
    SENTRY_DSN: env.SENTRY_DSN ?? '',
    SENTRY_ENVIRONMENT: env.SENTRY_ENVIRONMENT ?? '',
    SENTRY_RELEASE: env.SENTRY_RELEASE || env.VERCEL_GIT_COMMIT_SHA || '',
    SENTRY_TRACES_SAMPLE_RATE: env.SENTRY_TRACES_SAMPLE_RATE ?? '',
  }
  return {
  define: { __SENTRY_ENV__: JSON.stringify(sentryEnv) },
  plugins: [react(), tailwindcss(), dropUniverHyphenationLocales()],
  // `@/shared/…` and `@/features/…` instead of long relative paths.
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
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
}
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { cpSync } from 'node:fs'
import { resolve } from 'node:path'

export default defineConfig(({ mode }) => {
  const commercialApp = mode === 'commercial-app'

  return {
    plugins: [react(), ...(commercialApp ? [{
      name: 'offline-app-assets',
      apply: 'build' as const,
      transformIndexHtml: {
        order: 'post' as const,
        handler(html: string) {
          return html.replace('<script type="module" crossorigin ', '<script defer ')
        },
      },
      writeBundle({ dir = 'dist' }) {
        for (const asset of ['audio', 'icons', 'legal', 'manifest.webmanifest']) {
          cpSync(resolve('public', asset), resolve(dir, asset), { recursive: true })
        }
      },
    }] : [])],
    base: commercialApp || !process.env.GITHUB_ACTIONS ? '/' : '/uk-english-pass/',
    publicDir: commercialApp ? false : 'public',
    build: commercialApp ? {
      modulePreload: false,
      rolldownOptions: { output: { format: 'iife', inlineDynamicImports: true } },
    } : undefined,
  }
})

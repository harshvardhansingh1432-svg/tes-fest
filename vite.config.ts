import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
import { copyFileSync, mkdirSync } from 'node:fs'

// Copy the codecs this scene uses from the installed runtime for dev and production.
mkdirSync('public/spline', { recursive: true })
for (const name of ['bevel', 'process']) {
  copyFileSync('node_modules/@splinetool/runtime/build/' + name + '.wasm', 'public/spline/' + name + '.wasm')
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': fileURLToPath(new URL('.', import.meta.url)) } },
  build: { assetsDir: 'bundles' },
})

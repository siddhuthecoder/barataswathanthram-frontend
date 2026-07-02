import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'
import { fileURLToPath } from 'url'
import { existsSync, readFileSync, writeFileSync } from 'fs'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

// Tailwind v4 emits these as internal utility variables; annotate them so the
// design-sync token classifier surfaces them as "other" rather than untyped tokens.
const DS_KIND_OTHER = [
  '--tw-border-style',
  '--tw-outline-style',
  '--tw-space-y-reverse',
  '--ease-out',
  '--default-transition-duration',
  '--default-transition-timing-function',
]

function injectDsKindAnnotations() {
  return {
    name: 'ds-kind-annotations',
    apply: 'build',
    closeBundle() {
      const cssPath = resolve(__dirname, 'dist-lib/design-system.css')
      if (!existsSync(cssPath)) return
      let css = readFileSync(cssPath, 'utf8')
      for (const v of DS_KIND_OTHER) {
        const re = new RegExp(`(${v.replace(/-/g, '\\-')}\\s*:[^;\\n]+;)(?![^\\n]*\\/\\*\\s*@kind)`, 'g')
        css = css.replace(re, `$1 /* @kind other */`)
      }
      writeFileSync(cssPath, css)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), injectDsKindAnnotations()],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/design-system.js'),
      name: 'BarataSwathanthram',
      formats: ['es'],
      fileName: 'design-system',
    },
    outDir: 'dist-lib',
    cssCodeSplit: false,
    cssMinify: false,
    rollupOptions: {
      // Externalize React and its JSX runtime subpath exports so the design host's
      // React 18 is used at runtime instead of bundling React 19's dev runtime.
      external: ['react', 'react-dom', 'react/jsx-runtime', 'react/jsx-dev-runtime'],
    },
  },
})

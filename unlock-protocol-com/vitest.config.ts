// ABOUTME: Vitest config for the marketing site; uses the automatic JSX runtime so component
// ABOUTME: tests work without importing React (tsconfig keeps `jsx: preserve` for Next).
import { defineConfig } from 'vitest/config'

export default defineConfig({
  esbuild: {
    jsx: 'automatic',
  },
})

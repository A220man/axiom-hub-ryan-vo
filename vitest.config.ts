import { defineConfig } from 'vitest/config'
import path from 'path'

export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: ['./frontend/src/__tests__/setup.ts'],
    globals: true,
    css: true,
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './frontend/src'),
      },
    },
  },
})

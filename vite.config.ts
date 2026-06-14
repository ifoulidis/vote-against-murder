import { sveltekit } from '@sveltejs/kit/vite'
import path from 'path'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [sveltekit()],
  resolve: {
    alias: {
      '.prisma/client/index-browser': path.resolve('node_modules/.prisma/client/index-browser.js'),
    },
  },
  test: {
    include: ['src/**/*.{test,spec}.{js,ts}'],
  },
  ssr: {
    external: ['./prisma/generated/prisma', 'prisma/generated/prisma'],
  },
  server: {
    fs: {
      allow: [path.resolve('prisma/generated')],
    },
  },
})

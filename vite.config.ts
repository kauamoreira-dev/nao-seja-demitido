/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    cssTarget: ['chrome87', 'safari14'],
    reportCompressedSize: true,
    // Bundle único de ~160 kB comprimido (motor + 30 situações + arte SVG): dividir não compensa.
    chunkSizeWarningLimit: 600,
  },
  test: {
    include: ['tests/unit/**/*.test.ts'],
    environment: 'node',
  },
})

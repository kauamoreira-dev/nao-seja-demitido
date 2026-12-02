import { defineConfig, devices } from '@playwright/test'

const PORT = 4183
// BASE_URL permite rodar os testes contra a URL publicada (ex.: produção na Vercel).
const REMOTE = process.env.BASE_URL

export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 60_000,
  fullyParallel: true,
  retries: 0,
  reporter: [['list']],
  use: {
    baseURL: REMOTE ?? `http://localhost:${PORT}`,
    reducedMotion: 'reduce',
    locale: 'pt-BR',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'android-chrome', use: { ...devices['Pixel 7'] } },
    { name: 'iphone-webkit', use: { ...devices['iPhone 13'] }, testMatch: /smoke|responsive/ },
  ],
  webServer: REMOTE
    ? undefined
    : {
        command: `npm run build && npx vite preview --port ${PORT} --strictPort`,
        url: `http://localhost:${PORT}`,
        reuseExistingServer: true,
        timeout: 180_000,
      },
})

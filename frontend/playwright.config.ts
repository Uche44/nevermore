import { defineConfig } from '@playwright/test'

/**
 * Smoke tests against the production build. By default Playwright uses its own Chromium
 * (`npx playwright install chromium`). To use a browser you already have, set CHROMIUM_PATH, e.g. CHROMIUM_PATH=/usr/bin/chromium.
 */
export default defineConfig({
  testDir: 'e2e',
  timeout: 30_000,
  retries: 0,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:4173',
    launchOptions: process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
  },
  webServer: {
    command: 'npm run build && npm run preview -- --port 4173 --strictPort',
    url: 'http://localhost:4173',
    reuseExistingServer: true,
    timeout: 120_000,
  },
})

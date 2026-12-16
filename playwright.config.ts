import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: 'e2e',
  // Serves the prerendered build exactly as GitHub Pages would (static files only).
  webServer: {
    command: 'npm run preview',
    url: 'http://localhost:4173',
    reuseExistingServer: true,
  },
  use: { baseURL: 'http://localhost:4173', channel: process.env.CI ? undefined : 'chrome' },
})

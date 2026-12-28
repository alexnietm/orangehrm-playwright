import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  // La demo es pública y a veces va lenta: por eso los tiempos son amplios.
  timeout: 60_000,
  expect: { timeout: 15_000 },
  // De uno en uno, para no cargar una web que usa mucha gente.
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.BASE_URL ?? 'https://opensource-demo.orangehrmlive.com',
    viewport: { width: 1920, height: 1080 },
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1920, height: 1080 } },
    },
  ],
});

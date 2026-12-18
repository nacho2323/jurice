import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:4184'

export default defineConfig({
  testDir: './tests',
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4184 --strictPort',
    url: baseURL,
    reuseExistingServer: true,
  },
  use: {
    baseURL,
    browserName: 'chromium',
    locale: 'es-AR',
    reducedMotion: 'reduce',
  },
  projects: [
    { name: 'escritorio', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'móvil', use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
    {
      name: 'webkit',
      use: {
        browserName: 'webkit',
        viewport: { width: 375, height: 667 },
        isMobile: true,
        hasTouch: true,
      },
    },
  ],
})

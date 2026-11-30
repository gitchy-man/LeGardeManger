import { defineConfig, devices } from '@playwright/test';

// Même sous-chemin que la build testée (BASE_PATH=/LeGardeManger/ en CI, comme sur GitHub Pages).
// Les tests naviguent en relatif (`goto('./')`) pour rester sous ce chemin.
const url = `http://localhost:4173${process.env.BASE_PATH ?? '/'}`;

export default defineConfig({
  testDir: 'e2e',
  use: { baseURL: url },
  // Les tests tournent sur la version construite, service worker compris.
  webServer: {
    command: 'npm run build && npm run preview -- --port 4173 --strictPort',
    url,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
  projects: [{ name: 'mobile', use: { ...devices['Pixel 7'] } }],
});

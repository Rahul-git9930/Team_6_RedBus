// @ts-check
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests/TestScript',
  timeout: 60 * 1000,
  reporter: [['html', { open: 'never' }]],
  use: {
    channel: 'chrome',
    headless: false,
    viewport: { width: 1280, height: 720 },
  },
});

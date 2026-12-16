const { chromium, firefox, webkit } = require('@playwright/test');

const browserTypes = { chromium, firefox, webkit };

async function launchBrowser(options = {}) {
  const browserName = (options.browserName || process.env.BROWSER || 'chromium').toLowerCase();
  const browserType = browserTypes[browserName];

  if (!browserType) {
    throw new Error(
      `Unsupported browser "${browserName}". Choose chromium, firefox, or webkit.`
    );
  }

  return browserType.launch({
    // Match playwright.config.js: local browser runs are headed by default.
    headless: options.headless ?? process.env.HEADLESS === 'true',
    slowMo: options.slowMo ?? Number(process.env.SLOW_MO || 0),
    // Match the Playwright test configuration, which uses installed Chrome.
    ...(browserName === 'chromium' ? { channel: process.env.CHROMIUM_CHANNEL || 'chrome' } : {}),
  });
}

module.exports = { launchBrowser };

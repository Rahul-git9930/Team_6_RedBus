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
    headless: options.headless ?? process.env.HEADLESS !== 'false',
    slowMo: options.slowMo ?? Number(process.env.SLOW_MO || 0),
  });
}

module.exports = { launchBrowser };

const {
  Before,
  After,
  Status,
  setDefaultTimeout,
} = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');

// Increase default step timeout to 60s for browser actions and page loads
setDefaultTimeout(60 * 1000);

/**
 * Runs before each scenario.
 * Launches a fresh Google Chrome browser and isolated context (no persistent user-data folder).
 */
Before(async function () {
  this.browser = await chromium.launch({
    channel: 'chrome',
    headless: false,
    slowMo: 100,
  });
  this.context = await this.browser.newContext({
    viewport: { width: 1280, height: 720 },
  });
  this.page = await this.context.newPage();
});

/**
 * Runs after each scenario.
 * Captures a full-page screenshot on failure and closes page, context, and browser.
 */
After(async function (scenario) {
  if (scenario.result?.status === Status.FAILED && this.page) {
    const screenshot = await this.page.screenshot({ fullPage: true });
    await this.attach(screenshot, 'image/png');
  }

  if (this.page) {
    await this.page.close();
  }
  if (this.context) {
    await this.context.close();
  }
  if (this.browser) {
    await this.browser.close();
  }
});

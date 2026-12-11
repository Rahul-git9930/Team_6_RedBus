const {
  Before,
  After,
  Status,
  setDefaultTimeout,
} = require('@cucumber/cucumber');
const fs = require('node:fs/promises');
const path = require('node:path');
const { launchBrowser } = require('../Utils/browserUtils');

// Increase default step timeout to 60s for browser actions and page loads
setDefaultTimeout(60 * 1000);

/**
 * Runs before each scenario.
 * Launches the selected Playwright browser and an isolated context for each scenario.
 */
const hotelArtifactsRoot = path.resolve(__dirname, '../../reports/test-artifacts/hotels');

function safeFileName(value) {
  return value
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/gi, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase()
    .slice(0, 100) || 'hotel-scenario';
}

Before(async function (scenario) {
  this.browser = await launchBrowser();
  this.browserName = (process.env.BROWSER || 'chromium').toLowerCase();
  const featurePath = scenario.pickle.uri.replace(/\\/g, '/');
  this.isHotelScenario = featurePath.includes('/features/hotels/');

  const contextOptions = {
    viewport: { width: 1280, height: 720 },
  };

  if (this.isHotelScenario) {
    const uniqueId = `${process.pid}-${Date.now()}`;
    this.videoTempDir = path.join(
      hotelArtifactsRoot,
      '.video-temp',
      this.browserName,
      uniqueId
    );
    await fs.mkdir(this.videoTempDir, { recursive: true });
    contextOptions.recordVideo = { dir: this.videoTempDir };
  }

  this.context = await this.browser.newContext({
    ...contextOptions,
  });
  this.page = await this.context.newPage();
});

/**
 * Runs after each scenario.
 * Saves screenshot and video evidence for passed and failed hotel scenarios.
 */
After(async function (scenario) {
  const resultStatus = scenario.result?.status;
  const shouldSaveArtifacts = this.isHotelScenario &&
    (resultStatus === Status.PASSED || resultStatus === Status.FAILED);
  const outcome = resultStatus === Status.PASSED ? 'passed' : 'failed';
  const video = shouldSaveArtifacts ? this.page?.video() : undefined;
  let screenshotPath;
  let videoPath;

  try {
    if (shouldSaveArtifacts && this.page && !this.page.isClosed()) {
      const browserDirectory = path.join(this.browserName, outcome);
      const fileName = `${safeFileName(scenario.pickle.name)}-${Date.now()}-${process.pid}`;
      const screenshotDirectory = path.join(hotelArtifactsRoot, 'screenshots', browserDirectory);
      const videoDirectory = path.join(hotelArtifactsRoot, 'videos', browserDirectory);
      await Promise.all([
        fs.mkdir(screenshotDirectory, { recursive: true }),
        fs.mkdir(videoDirectory, { recursive: true }),
      ]);

      screenshotPath = path.join(screenshotDirectory, `${fileName}.png`);
      videoPath = path.join(videoDirectory, `${fileName}.webm`);
      await this.page.screenshot({ path: screenshotPath, fullPage: true });
    }
  } catch (error) {
    console.error(`Could not save hotel screenshot: ${error.message}`);
  }

  try {
    await this.context?.close();
    if (video && videoPath) {
      await video.saveAs(videoPath);
    }
  } catch (error) {
    console.error(`Could not save hotel video: ${error.message}`);
  } finally {
    if (this.videoTempDir) {
      await fs.rm(this.videoTempDir, { recursive: true, force: true });
    }
    await this.browser?.close();
  }
});

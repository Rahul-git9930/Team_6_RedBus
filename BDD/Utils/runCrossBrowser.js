const { spawn } = require('node:child_process');
const path = require('node:path');

const cucumberPackage = require.resolve('@cucumber/cucumber/package.json');
const cucumberBin = path.join(path.dirname(cucumberPackage), 'bin/cucumber.js');
const cucumberArgs = process.argv.slice(2);
const browsers = (process.env.BROWSERS || 'chromium,firefox,webkit')
  .split(',')
  .map((name) => name.trim().toLowerCase())
  .filter(Boolean);

const projectRoot = path.resolve(__dirname, '../..');

function runBrowser(browser) {
  console.log(`\n=== Starting Cucumber suite: ${browser} ===`);

  return new Promise((resolve) => {
    const child = spawn(process.execPath, [cucumberBin, ...cucumberArgs], {
      cwd: projectRoot,
      env: {
        ...process.env,
        BROWSER: browser,
        BROWSER_REPORT_SUFFIX: `-${browser}`,
      },
      stdio: 'inherit',
    });

    child.once('error', (error) => {
      console.error(`Could not run Cucumber for ${browser}:`, error.message);
      resolve({ browser, passed: false });
    });

    child.once('close', (code) => {
      console.log(`=== ${browser} finished with exit code ${code} ===`);
      resolve({ browser, passed: code === 0 });
    });
  });
}

async function main() {
  const results = await Promise.all(browsers.map(runBrowser));
  const failed = results.filter((result) => !result.passed);
  if (failed.length) {
    console.error(`Browser suites failed: ${failed.map(({ browser }) => browser).join(', ')}`);
  } else {
    console.log('All browser suites passed.');
  }
  process.exitCode = failed.length ? 1 : 0;
}

main().catch((error) => {
  console.error('Could not prepare test artifact folders:', error.message);
  process.exitCode = 1;
});

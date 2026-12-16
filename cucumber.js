const fs = require('node:fs');
const path = require('node:path');

const common = {
  require: ['BDD/StepDefinitions/**/*.js', 'BDD/Hooks/**/*.js'],
  formatOptions: {
    snippetInterface: 'async-await',
  },
};

const hotelFeatureFiles = [
  'BDD/features/hotels/tc12_to_tc16_hotels.feature',
  'BDD/features/hotels/tc17_hotelSearchCsvDataDriven.feature',
  'BDD/features/hotels/tc18_hotelPositive.feature',
  'BDD/features/hotels/tc19_hotelNegative.feature',
  'BDD/features/hotels/tc20_hotelStatic.feature',
  'BDD/features/hotels/tc21_hotelParameterized.feature',
  'BDD/features/hotels/tc22_hotelSearchExcelDataDriven.feature',
];
const railwayFeatureFiles = [
  'BDD/features/railways/tc01_positiveTrainSearch.feature',
  'BDD/features/railways/tc02_sameStationNegative.feature',
  'BDD/features/railways/tc03_multipleRoutesDataDriven.feature',
  'BDD/features/railways/tc04_irctcAadhaarGuideVideoShare.feature',
];
const allFeatureFiles = [...hotelFeatureFiles, ...railwayFeatureFiles];

const reportDirectory = path.resolve(__dirname, 'reports/cucumber-report');
fs.mkdirSync(reportDirectory, { recursive: true });

function createProfile({ paths, tags, reportName }) {
  const reportSuffix = process.env.BROWSER_REPORT_SUFFIX || '';
  const profile = {
    ...common,
    paths,
    format: [
      'progress-bar',
      'summary',
      `html:reports/cucumber-report/${reportName}${reportSuffix}.html`,
      'allure-cucumberjs/reporter',
    ],
    formatOptions: {
      ...common.formatOptions,
      resultsDir: `reports/allure-results/${reportName}${reportSuffix}`,
    },
  };

  if (tags) profile.tags = tags;
  return profile;
}

module.exports = {
  all: createProfile({
    paths: allFeatureFiles,
    reportName: 'all',
  }),
  default: createProfile({
    paths: hotelFeatureFiles,
    reportName: 'index',
  }),
  hotels: createProfile({
    paths: hotelFeatureFiles,
    reportName: 'index',
  }),
  tc12to16: createProfile({
    paths: ['BDD/features/hotels/tc12_to_tc16_hotels.feature'],
    reportName: 'tc12-to-tc16',
  }),
  tc17: createProfile({
    paths: ['BDD/features/hotels/tc17_hotelSearchCsvDataDriven.feature'],
    reportName: 'tc17-csv',
  }),
  tc18: createProfile({
    paths: ['BDD/features/hotels/tc18_hotelPositive.feature'],
    reportName: 'tc18-positive',
  }),
  tc19: createProfile({
    paths: ['BDD/features/hotels/tc19_hotelNegative.feature'],
    reportName: 'tc19-negative',
  }),
  tc20: createProfile({
    paths: ['BDD/features/hotels/tc20_hotelStatic.feature'],
    reportName: 'tc20-static',
  }),
  tc21: createProfile({
    paths: ['BDD/features/hotels/tc21_hotelParameterized.feature'],
    reportName: 'tc21-parameterized',
  }),
  tc22: createProfile({
    paths: ['BDD/features/hotels/tc22_hotelSearchExcelDataDriven.feature'],
    reportName: 'tc22-excel',
  }),
  positive: createProfile({
    paths: hotelFeatureFiles,
    tags: '@Positive',
    reportName: 'positive',
  }),
  negative: createProfile({
    paths: hotelFeatureFiles,
    tags: '@Negative',
    reportName: 'negative',
  }),
  static: createProfile({
    paths: hotelFeatureFiles,
    tags: '@Static',
    reportName: 'static',
  }),
  datadriven: createProfile({
    paths: hotelFeatureFiles,
    tags: '@DataDriven',
    reportName: 'data-driven',
  }),
  parameterized: createProfile({
    paths: hotelFeatureFiles,
    tags: '@Parameterized',
    reportName: 'parameterized',
  }),
};

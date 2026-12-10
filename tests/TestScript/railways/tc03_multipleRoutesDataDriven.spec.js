const { test } = require('@playwright/test');
const { TrainTicketActions } = require('../../PageAction/railways/TrainTicketActions');
const trainRoutesData = require('../../../test-data/railways/trainRoutesData.json');

test.describe('TrainSearchFunctionality - Data-Driven (TDD)', () => {
  for (const row of trainRoutesData.dataDrivenRoutes) {
    test(`TC_03_SearchTrains_MultipleRoutesAndDates_DataDriven - ${row.expectedHeader}`, async ({ page }) => {
      const trainActions = new TrainTicketActions(page);

      await trainActions.navigateToRailways();
      await trainActions.searchTrain(row.fromCity, row.fromStation, row.toCity, row.toStation, row.dateChip);
      await trainActions.verifySearchResults(row.fromCode, row.toCode);
    });
  }
});

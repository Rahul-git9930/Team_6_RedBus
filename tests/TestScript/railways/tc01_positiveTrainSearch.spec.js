const { test } = require('@playwright/test');
const { TrainTicketActions } = require('../../PageAction/railways/TrainTicketActions');
const trainRoutesData = require('../../../test-data/railways/trainRoutesData.json');

test.describe('TrainSearchFunctionality - Positive (TDD)', () => {
  test('TC_01_SearchTrains_ValidRouteAndDate_Positive', async ({ page }) => {
    const trainActions = new TrainTicketActions(page);
    const data = trainRoutesData.positiveSearch;

    await trainActions.navigateToRailways();
    await trainActions.searchTrain(data.fromCity, data.fromStation, data.toCity, data.toStation, data.dateChip);
    await trainActions.verifySearchResults(data.fromCode, data.toCode, true);
  });
});

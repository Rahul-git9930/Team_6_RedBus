const { test } = require('@playwright/test');
const { TrainTicketActions } = require('../../PageAction/railways/TrainTicketActions');
const trainRoutesData = require('../../../test-data/railways/trainRoutesData.json');

test.describe('TrainSearchFunctionality - Negative (TDD)', () => {
  test('TC_02_SearchTrains_SameSourceAndDestination_Negative', async ({ page }) => {
    const trainActions = new TrainTicketActions(page);
    const data = trainRoutesData.negativeSameStation;

    await trainActions.navigateToRailways();
    await trainActions.searchTrain(data.fromCity, data.fromStation, data.toCity, data.toStation);
    await trainActions.verifySameStationBlocked();
  });
});

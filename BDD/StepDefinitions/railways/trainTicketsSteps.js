const { Given, When, Then } = require('@cucumber/cucumber');
const { TrainTicketActions } = require('../../../tests/PageAction/railways/TrainTicketActions');

Given('the user navigates to the redBus Railways page', async function () {
  this.trainActions = new TrainTicketActions(this.page);
  await this.trainActions.navigateToRailways();
});

When(
  'the user searches trains from {string} station {string} to {string} station {string} for {string}',
  async function (fromCity, fromStation, toCity, toStation, dateChip) {
    await this.trainActions.searchTrain(fromCity, fromStation, toCity, toStation, dateChip);
  }
);

When(
  'the user searches trains from {string} station {string} to {string} station {string} without selecting date',
  async function (fromCity, fromStation, toCity, toStation) {
    await this.trainActions.searchTrain(fromCity, fromStation, toCity, toStation);
  }
);

When(
  'the user selects From {string} station {string} and To {string} station {string}',
  async function (fromCity, fromStation, toCity, toStation) {
    await this.trainActions.selectFromStation(fromCity, fromStation);
    await this.trainActions.selectToStation(toCity, toStation);
  }
);

When('the user swaps stations, toggles Free Cancellation, and clicks Search Trains', async function () {
  await this.trainActions.swapStations();
  await this.trainActions.toggleFreeCancellation();
  await this.trainActions.clickSearchTrains();
});

Then(
  'the search results URL should contain src {string} and dst {string} with train count',
  async function (fromCode, toCode) {
    await this.trainActions.verifySearchResults(fromCode, toCode, true);
  }
);

Then(
  'the search results URL should contain src {string} and dst {string}',
  async function (fromCode, toCode) {
    await this.trainActions.verifySearchResults(fromCode, toCode);
  }
);

Then(
  'the search results URL should contain src {string}, dst {string}, and fcOpted=true',
  async function (fromCode, toCode) {
    await this.trainActions.verifySearchResults(fromCode, toCode, false, true);
  }
);

Then('navigation to search results should be blocked', async function () {
  await this.trainActions.verifySameStationBlocked();
});

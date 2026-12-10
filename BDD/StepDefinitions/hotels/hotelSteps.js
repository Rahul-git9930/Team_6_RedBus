const { Given, When, Then } = require('@cucumber/cucumber');
const { HotelsActions } = require('../../../tests/PageAction/hotels/HotelsActions');
const hotelData = require('../../../test-data/hotels/hotelsData.json');

Given('the user navigates to the redBus Hotels page', async function () {
  this.hotelsActions = new HotelsActions(this.page);
  await this.hotelsActions.navigateToHotels();
});

When('the user searches hotels in {string}', async function (city) {
  await this.hotelsActions.selectLocation(city);
  await this.hotelsActions.searchHotels();
});

Then('the hotel search URL should contain city {string}', async function (city) {
  await this.hotelsActions.verifyHotelSearchResults(city);
});

When('the user selects a check-in date and check-out date', async function () {
  await this.hotelsActions.selectCheckInAndCheckOut(
    hotelData.dates.checkInOffset,
    hotelData.dates.stayLength
  );
});

When('the user changes the room and adult options', async function () {
  await this.hotelsActions.changeRoomsAndAdults(
    hotelData.guests.rooms,
    hotelData.guests.adults
  );
});

Then('the Hotels page feature sections should be visible', async function () {
  await this.hotelsActions.verifyFeatureSections();
});
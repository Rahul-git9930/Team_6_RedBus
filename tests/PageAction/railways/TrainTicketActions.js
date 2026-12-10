const { TrainTicketPage } = require('../../PageObject/railways/TrainTicketPage');

/**
 * TrainTicketActions instantiates TrainTicketPage and encapsulates
 * business workflows and assertions for TrainSearchFunctionality.
 */
class TrainTicketActions {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.trainPage = new TrainTicketPage(page);
  }

  /**
   * Navigates to the redBus Train Ticket Booking page.
   */
  async navigateToRailways() {
    await this.trainPage.navigate('https://www.redbus.in/railways');
  }

  /**
   * Opens From overlay, fills the city query, and selects the matching station option.
   * @param {string} fromCity
   * @param {string} fromStation
   */
  async selectFromStation(fromCity, fromStation) {
    await this.trainPage.clickLocator(this.trainPage.fromTrigger);
    await this.trainPage.fillLocator(this.trainPage.stationSearchInput, fromCity);
    await this.trainPage.clickLocator(this.trainPage.stationOption(fromStation));
  }

  /**
   * Opens To overlay if not already auto-opened, fills city query, and selects the matching station.
   * @param {string} toCity
   * @param {string} toStation
   */
  async selectToStation(toCity, toStation) {
    await this.trainPage.page.waitForTimeout(300);
    if (!(await this.trainPage.stationSearchInput.isVisible())) {
      await this.trainPage.clickLocator(this.trainPage.toTrigger);
    }
    await this.trainPage.fillLocator(this.trainPage.stationSearchInput, toCity);
    await this.trainPage.clickLocator(this.trainPage.stationOption(toStation));
  }

  /**
   * Clicks the quick-date button (e.g. "Tomorrow", "Day After").
   * @param {string} dateLabel
   */
  async selectQuickDate(dateLabel) {
    await this.trainPage.clickLocator(this.trainPage.quickDateBtn(dateLabel));
  }

  /**
   * Clicks the Swap Stations button.
   */
  async swapStations() {
    await this.trainPage.clickLocator(this.trainPage.swapStationsBtn);
  }

  /**
   * Ensures the Free Cancellation checkbox is checked.
   */
  async toggleFreeCancellation() {
    const toggle = this.trainPage.freeCancellationToggle.first();
    if (!(await toggle.isChecked())) {
      await toggle.click({ force: true });
    }
  }

  /**
   * Clicks the Search Trains button.
   */
  async clickSearchTrains() {
    await this.trainPage.clickLocator(this.trainPage.searchTrainsBtn);
  }

  /**
   * Selects From, To, optional quick date chip, and clicks Search Trains.
   * @param {string} fromCity
   * @param {string} fromStation
   * @param {string} toCity
   * @param {string} toStation
   * @param {string} [dateChip]
   */
  async searchTrain(fromCity, fromStation, toCity, toStation, dateChip) {
    await this.selectFromStation(fromCity, fromStation);
    await this.selectToStation(toCity, toStation);
    if (dateChip) {
      await this.selectQuickDate(dateChip);
    }
    await this.clickSearchTrains();
  }

  /**
   * Verifies search results URL query params (`src`, `dst`, optional `fcOpted=true`)
   * and optional train count text.
   * @param {string} fromCode
   * @param {string} toCode
   * @param {boolean} [checkTrainCount=false]
   * @param {boolean} [expectFreeCancellation=false]
   */
  async verifySearchResults(fromCode, toCode, checkTrainCount = false, expectFreeCancellation = false) {
    await this.trainPage.assertUrlMatches(/(\/railways\/search|\/train-tickets\/)/, 15000);
    await this.trainPage.assertUrlMatches(new RegExp(`src=${fromCode}`), 15000);
    await this.trainPage.assertUrlMatches(new RegExp(`dst=${toCode}`), 15000);

    if (expectFreeCancellation) {
      await this.trainPage.assertUrlMatches(/fcOpted=true/, 15000);
    }

    if (checkTrainCount) {
      await this.trainPage.waitForVisible(this.trainPage.trainCountText, 15000);
    }
  }

  /**
   * Verifies that navigation to `/railways/search` is blocked when From and To are identical.
   */
  async verifySameStationBlocked() {
    await this.trainPage.page.waitForTimeout(1000);
    await this.trainPage.assertUrlNotMatches(/\/railways\/search/);
  }
}

module.exports = { TrainTicketActions };

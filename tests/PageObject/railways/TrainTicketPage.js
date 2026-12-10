const { BasePage } = require('../../BaseClass/BasePage');

/**
 * TrainTicketPage extends BasePage and stores XPath locators
 * for the redBus Train Ticket Booking page (`https://www.redbus.in/railways`).
 */
class TrainTicketPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);

    // Search Widget Inputs & Buttons
    this.fromTrigger = page.locator("//*[normalize-space()='From']");
    this.toTrigger = page.locator("//*[normalize-space()='To']");
    this.stationSearchInput = page
      .locator("//input[not(@type='checkbox') and not(@type='hidden') and not(@disabled)]")
      .first();
    this.stationOption = (stationName) =>
      page.locator(`//div[contains(@class,'listHeader') and normalize-space()='${stationName}']`).first();
    this.swapStationsBtn = page.locator("//*[@id='rails-search-widget-source']/following-sibling::*[1]");
    this.quickDateBtn = (dateLabel) =>
      page.locator(`//button[normalize-space()='${dateLabel}'] | //span[normalize-space()='${dateLabel}']`);
    this.freeCancellationToggle = page.locator("//input[@type='checkbox']");
    this.searchTrainsBtn = page.locator("//button[normalize-space()='Search Trains']");

    // Results Page Locators
    this.trainCountText = page.locator(
      "//*[contains(text(),'trains') and not(self::script) and not(self::style) and not(self::title)]"
    );
  }
}

module.exports = { TrainTicketPage };

const { BasePage } = require('../BaseClass/BasePage');

class BusSearchPage extends BasePage {
  constructor(page) {
    super(page);
    this.fromInput = page.getByRole('combobox', { name: 'From', exact: true });
    this.toInput = page.getByRole('combobox', { name: 'To', exact: true });
    this.searchBusesButton = page.getByRole('button', { name: 'Search buses', exact: true });
  }

  async selectFrom(location) {
    await this.fillLocator(this.fromInput, location);
    await this.clickLocator(this.page.getByRole('option').first());
  }

  async selectTo(location) {
    await this.fillLocator(this.toInput, location);
    await this.clickLocator(this.page.getByRole('option').first());
  }
}

module.exports = { BusSearchPage };
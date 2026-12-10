const { test, expect } = require('@playwright/test');
const { BusSearchPage } = require('../PageObject/BusSearchPage');

test('TC_11 - Search buses from Delhi to Mumbai', async ({ page }) => {
  const search = new BusSearchPage(page);
  await search.navigate('https://www.redbus.in');
  await search.selectFrom('Delhi');
  await expect(search.fromInput).toHaveValue(/Delhi/);
  await search.selectTo('Mumbai');
  await expect(search.toInput).toHaveValue(/Mumbai/);
  await search.clickLocator(search.searchBusesButton);
  await expect(page).toHaveURL(/\/search\?/);

  const url = new URL(page.url());
  expect(url.searchParams.get('fromCityName')).toContain('Delhi');
  expect(url.searchParams.get('toCityName')).toContain('Mumbai');
});
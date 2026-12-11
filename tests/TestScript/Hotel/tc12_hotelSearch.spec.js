const { test, expect } = require('@playwright/test');
const { HotelsPage } = require('../../PageObject/hotels/HotelsPage');

test('TC_12 - Search hotels in Mumbai', async ({ page }) => {
  const hotels = new HotelsPage(page);
  await hotels.navigate('https://www.redbus.in/hotels');
  await expect(hotels.locationButton).toBeVisible();
  await hotels.selectLocation('Mumbai');
  await expect(hotels.locationButton).toContainText('Mumbai');
  await hotels.searchHotels();

  await expect(page).toHaveURL(/\/hotels\/search\?/);
  await expect.poll(() => new URL(page.url()).searchParams.get('city')).toBe('Mumbai');
});

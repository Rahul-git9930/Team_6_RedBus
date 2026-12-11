const { test } = require('@playwright/test');
const XLSX = require('xlsx');
const path = require('node:path');
const { HotelsActions } = require('../../PageAction/hotels/HotelsActions');

const workbookPath = path.join(__dirname, '../../../test-data/hotels/hotelSearchData.xlsx');
const workbook = XLSX.readFile(workbookPath);
const rows = XLSX.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]]);

test.describe('Hotel Search - Excel Data-Driven (TDD)', () => {
  for (const row of rows) {
    test(`TC_22_SearchHotels_ExcelDataDriven - ${row.City}`, async ({ page }) => {
      const hotelsActions = new HotelsActions(page);
      await hotelsActions.navigateToHotels();
      await hotelsActions.selectLocation(row.City);
      await hotelsActions.searchHotels();
      await hotelsActions.verifyHotelSearchResults(row.ExpectedCity);
    });
  }
});
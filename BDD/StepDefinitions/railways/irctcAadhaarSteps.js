const { When, Then } = require('@cucumber/cucumber');
const { IrctcAadhaarLinkActions } = require('../../../tests/PageAction/railways/IrctcAadhaarLinkActions');

When(
  'the user opens the IRCTC Aadhaar link guide and verifies heading {string}',
  async function (expectedHeading) {
    this.aadhaarActions = new IrctcAadhaarLinkActions(this.page);
    await this.aadhaarActions.openAadhaarLinkGuide(expectedHeading);
  }
);

Then('the embedded YouTube video iframe should be visible', async function () {
  await this.aadhaarActions.verifyYouTubeIframeVisible();
});

When('the user plays the embedded video for {int} seconds and pauses it', async function (seconds) {
  await this.aadhaarActions.playAndPauseEmbeddedVideo(seconds * 1000);
});

Then(
  'the user opens the video Share modal and verifies the WhatsApp share option is visible',
  async function () {
    await this.aadhaarActions.openShareAndVerifyWhatsApp();
  }
);

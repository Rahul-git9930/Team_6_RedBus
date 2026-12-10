const { test } = require('@playwright/test');
const { IrctcAadhaarLinkActions } = require('../../PageAction/railways/IrctcAadhaarLinkActions');
const irctcAadhaarData = require('../../../test-data/railways/irctcAadhaarData.json');

test.describe('TS_01: IRCTC Aadhaar Linking Guide & Outbound Portal Verification (TDD)', () => {
  test('TC_01_VerifyAnnouncementsNavigation_EmbeddedVideoPlayback_And_WhatsAppShare', async ({ page }) => {
    const aadhaarActions = new IrctcAadhaarLinkActions(page);
    const data = irctcAadhaarData.tc01AadhaarGuide;

    await aadhaarActions.navigateToRailways();
    await aadhaarActions.openAadhaarLinkGuide(data.expectedHeading);
    await aadhaarActions.verifyYouTubeIframeVisible();
    await aadhaarActions.playAndPauseEmbeddedVideo(data.playDurationMs);
    await aadhaarActions.openShareAndVerifyWhatsApp();
  });
});

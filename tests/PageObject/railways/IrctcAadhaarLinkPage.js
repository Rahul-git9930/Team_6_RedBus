const { BasePage } = require('../../BaseClass/BasePage');

/**
 * IrctcAadhaarLinkPage extends BasePage and stores locators for
 * TS_01: IRCTC Aadhaar Linking Guide & Outbound Portal Verification (redRail).
 */
class IrctcAadhaarLinkPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);

    // Entry link on https://www.redbus.in/railways
    this.aadhaarLinkCard = page.locator('a[href*="/railways/irctc-adhaar-link"]').first();

    // Guide page heading & YouTube iframe
    this.guideHeading = (headingText) =>
      page.locator(`//*[contains(normalize-space(), '${headingText}')]`).first();
    this.youtubeIframeElement = page.locator('iframe[src*="youtube.com/embed"]').first();
    this.youtubeFrame = page.frameLocator('iframe[src*="youtube.com/embed"]').first();

    // Locators inside YouTube iframe (supporting both standard & compact YouTube embed controls)
    this.ytPlayBtn = this.youtubeFrame
      .locator('button.ytp-large-play-button, button.ytmCuedOverlayPlayButton')
      .first();
    this.ytVideo = this.youtubeFrame.locator('video.html5-main-video').first();
    this.ytPauseBtn = this.youtubeFrame
      .locator('button.ytp-play-button[aria-label*="Pause"], button[aria-label="Pause video"]')
      .first();
    this.ytShareBtn = this.youtubeFrame
      .locator('button.ytp-share-button:visible, button[aria-label="Share"]:visible')
      .first();
    this.ytShareDialog = this.youtubeFrame
      .locator('.ytp-share-panel:visible, bottom-sheet-container[aria-hidden="false"]:visible, [role="dialog"]:visible')
      .first();
    this.ytWhatsAppOption = this.youtubeFrame
      .locator(
        '.ytp-share-panel-service-button:visible, a[aria-label*="WhatsApp"]:visible, button[aria-label*="WhatsApp"]:visible, [aria-label*="WhatsApp"]:visible, [title*="WhatsApp"]:visible, a[href*="whatsapp"]:visible, a[href*="wa.me"]:visible'
      )
      .first();
  }
}

module.exports = { IrctcAadhaarLinkPage };

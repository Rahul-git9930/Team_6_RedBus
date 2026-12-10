Feature: TS_01 - IRCTC Aadhaar Linking Guide & Outbound Portal Verification

  Background:
    Given the user navigates to the redBus Railways page

  @Positive @IrctcAadhaar @TC_04
  Scenario: TC_01_VerifyAnnouncementsNavigation_EmbeddedVideoPlayback_And_WhatsAppShare
    When the user opens the IRCTC Aadhaar link guide and verifies heading "Steps to link your IRCTC id with Aadhaar"
    Then the embedded YouTube video iframe should be visible
    When the user plays the embedded video for 3 seconds and pauses it
    Then the user opens the video Share modal and verifies the WhatsApp share option is visible

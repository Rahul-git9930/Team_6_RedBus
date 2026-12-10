Feature: Hotel Page Features

  Background:
    Given the user navigates to the redBus Hotels page

  @Positive @TC_14
  Scenario: TC_14_VerifyHotelsPageFeatureSections_Positive
    Then the Hotels page feature sections should be visible

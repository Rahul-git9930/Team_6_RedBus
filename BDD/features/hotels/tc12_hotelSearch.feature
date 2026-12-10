Feature: Hotel Search Functionality

  Background:
    Given the user navigates to the redBus Hotels page

  @Positive @TC_12
  Scenario: TC_12_SearchHotels_ByLocation_Positive
    When the user searches hotels in "Mumbai"
    Then the hotel search URL should contain city "Mumbai"

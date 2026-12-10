Feature: Hotel Search - Data-Driven Multiple Locations

  Background:
    Given the user navigates to the redBus Hotels page

  @DataDriven @TC_16
  Scenario Outline: TC_16_SearchHotels_MultipleLocations_DataDriven
    When the user searches hotels in "<City>"
    Then the hotel search URL should contain city "<ExpectedCity>"

    Examples:
      | City      | ExpectedCity |
      | Mumbai    | Mumbai       |
      | Delhi     | Delhi        |
      | Bangalore | Bangalore    |

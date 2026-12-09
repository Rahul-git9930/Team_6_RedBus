Feature: TrainSearchFunctionality - Negative Same Station Validation

  Background:
    Given the user navigates to the redBus Railways page

  @Negative @TC_02
  Scenario: TC_02_SearchTrains_SameSourceAndDestination_Negative
    When the user searches trains from "Pune" station "Pune Jn" to "Pune" station "Pune Jn" without selecting date
    Then navigation to search results should be blocked

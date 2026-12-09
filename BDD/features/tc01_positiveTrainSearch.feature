Feature: TrainSearchFunctionality - Positive Train Search

  Background:
    Given the user navigates to the redBus Railways page

  @Positive @TC_01
  Scenario: TC_01_SearchTrains_ValidRouteAndDate_Positive
    When the user searches trains from "Pune" station "Pune Jn" to "Mumbai" station "Mumbai CST" for "Tomorrow"
    Then the search results URL should contain src "PUNE" and dst "CSMT" with train count

Feature: TrainSearchFunctionality - Data-Driven Multiple Routes

  Background:
    Given the user navigates to the redBus Railways page

  @DataDriven @TC_03
  Scenario Outline: TC_03_SearchTrains_MultipleRoutesAndDates_DataDriven
    When the user searches trains from "<FromCity>" station "<FromStation>" to "<ToCity>" station "<ToStation>" for "<DateChip>"
    Then the search results URL should contain src "<FromCode>" and dst "<ToCode>"

    Examples:
      | FromCity  | FromStation         | FromCode | ToCity    | ToStation      | ToCode | DateChip  |
      | Chennai   | MGR Chennai Central | MAS      | Bangalore | Bengaluru City | SBC    | Tomorrow  |
      | Bangalore | Bengaluru City      | SBC      | Mysuru    | Mysuru Jn      | MYS    | Day After |
      | Mumbai    | Mumbai CST          | CSMT     | Pune      | Pune Jn        | PUNE   | Tomorrow  |

Feature: Android Settings App Test
  Scenario: Test Settings Navigation
    Given I launch the application
    When I tap on Network & internet
    And I tap on Internet
    Then I see Wi‑Fi text
    When I go back
    And I tap on Display
    Then I see Display size text
    When I go back twice
    Then I verify app is still running
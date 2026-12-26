Feature: Logout

  Scenario: Customer can log out
    Given I am logged in as "demo@example.com"
    When I log out
    Then I should be a guest again

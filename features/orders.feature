@orders @regression
Feature: My orders

  Scenario: A new order is shown in my account
    Given I am a new customer
    And I have ordered 2 "Yoga Mat" for $70
    When I open my orders
    Then I should see 1 order with the total $70

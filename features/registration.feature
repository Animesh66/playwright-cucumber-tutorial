Feature: Registration
  As a new visitor
  I want to create an account
  So that I can place orders

  Scenario: Register a new customer
    Given I am on the registration page
    When I fill in the registration form with my details
    And I submit the registration form
    Then I should see the message "Account created!"

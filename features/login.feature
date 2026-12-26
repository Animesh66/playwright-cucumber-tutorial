Feature: Login
  As a registered customer
  I want to sign in to my account
  So that I can place orders

  Scenario: Successful login with valid details
    Given I am on the login page
    When I login with email "demo@example.com" and password "Demo@1234"
    Then I should see the greeting "Hi, Demo User"
    And my account page should show my email

  Scenario: Login fails with a wrong password
    Given I am on the login page
    When I login with email "demo@example.com" and password "WrongPass1"
    Then I should see the login error "Invalid credentials"
    And I should still be on the login page

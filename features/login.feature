@login @regression
Feature: Login
  As a registered customer
  I want to sign in to my account
  So that I can place orders

  Background:
    Given I am on the login page

  @smoke
  Scenario: Successful login with valid details
    When I login with email "demo@example.com" and password "Demo@1234"
    Then I should see the greeting "Hi, Demo User"
    And my account page should show my email

  Scenario: Login fails with a wrong password
    When I login with email "demo@example.com" and password "WrongPass1"
    Then I should see the login error "Invalid credentials"
    And I should still be on the login page

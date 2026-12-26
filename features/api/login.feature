@api @regression
Feature: Login API

  Scenario: Login with valid details returns a token
    When I send a POST request to "auth/login" with:
      """json
      { "email": "demo@example.com", "password": "Demo@1234" }
      """
    Then the response status should be 200
    And I should receive a token

  Scenario: Login without a password is refused
    When I send a POST request to "auth/login" with:
      """json
      { "email": "nobody@example.com" }
      """
    Then the response status should be 400
    And the response message should be "Invalid credentials"

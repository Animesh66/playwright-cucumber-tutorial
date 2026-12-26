@api @regression
Feature: Orders API

  Scenario: Orders are private
    When I send a GET request to "orders"
    Then the response status should be 401

  Scenario: A customer can read their own orders
    Given I have a token for "demo@example.com"
    When I send a GET request to "orders" with my token
    Then the response status should be 200

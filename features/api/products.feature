@api @regression
Feature: Products API

  Scenario: Read the product list
    When I send a GET request to "products"
    Then the response status should be 200
    And the response should contain 40 products
    And every product should have a name and a price

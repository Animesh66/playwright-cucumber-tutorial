Feature: Shop page
  As a customer
  I want to filter the products
  So that I can find something faster

  Scenario: Filter products by category
    Given I am on the shop page
    Then I should see 40 products
    When I select the category "Home Decor"
    Then I should see 8 products

Feature: Shop page
  As a customer
  I want to filter the products
  So that I can find something faster

  Scenario Outline: Filter products by <category>
    Given I am on the shop page
    When I select the category "<category>"
    Then I should see <count> products

    Examples:
      | category    | count |
      | Electronics | 11    |
      | Home Decor  | 8     |
      | Accessories | 6     |
      | Furniture   | 5     |
      | Clothing    | 5     |
      | Food        | 5     |

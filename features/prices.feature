Feature: Product prices

  Scenario: Normal price and sale price
    Given I am on the shop page
    Then the product "4K Monitor" should cost $499
    And the product "4K Monitor" should not be on sale
    And the product "Mechanical Keyboard" should cost $103
    And the product "Mechanical Keyboard" should be on sale

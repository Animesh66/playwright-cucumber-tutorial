Feature: Product prices

  Scenario: Normal price and sale price
    Given I am on the shop page
    Then the product "4K Monitor" should cost $499
    And the product "4K Monitor" should not be on sale
    And the product "Mechanical Keyboard" should cost $103
    And the product "Mechanical Keyboard" should be on sale

  Scenario: Price list of the week
    Given I am on the shop page
    Then I should see these prices:
      | product                | price |
      | Coffee Maker           | $99   |
      | Yoga Mat               | $35   |
      | Artisan Dark Chocolate | $12   |
      | Gaming Mouse           | $59   |

  Scenario: Text on the product card
    Given I am on the shop page
    Then the card of "4K Monitor" should contain:
      """
      4K Monitor
      Crystal clear display for work and play.
      """

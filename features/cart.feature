@cart @regression
Feature: Cart and checkout

  Background:
    Given I am logged in as "demo@example.com"
    And I have these products in my cart:
      | 4K Monitor   |
      | Coffee Maker |

  Scenario: The cart shows the total price
    When I open my cart
    Then the total should be $598

  Scenario: Remove a product from the cart
    When I remove "Coffee Maker" from my cart
    Then the total should be $499

  @smoke
  Scenario: Pay with a valid card
    When I pay with a valid card
    Then my order should be confirmed

  Scenario Outline: The payment is refused when <reason>
    When I pay with card number "<number>", expiry "<expiry>" and CVV "<cvv>"
    Then I should see the message "<message>"

    Examples:
      | reason               | number           | expiry | cvv | message             |
      | one digit is wrong   | 4111111111111112 | 12/30  | 123 | Invalid card number |
      | the card has expired | 4111111111111111 | 01/20  | 123 | Card has expired    |
      | the CVV is too short | 4111111111111111 | 12/30  | 12  | Invalid CVV         |

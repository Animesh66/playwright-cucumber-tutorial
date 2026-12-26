@registration @regression
Feature: Registration
  As a new visitor
  I want to create an account
  So that I can place orders

  Background:
    Given I am on the registration page

  Rule: A visitor can register with valid details

    @smoke
    Scenario: Register a new customer
      When I fill in the registration form with my details
      And I submit the registration form
      Then I should see the message "Account created!"

    Scenario: Register with my own details
      When I fill in the registration form with these details:
        | name     | Rahul Verma |
        | gender   | Male        |
        | birthday | 1990-02-14  |
      And I submit the registration form
      Then I should see the message "Account created!"

  Rule: Both passwords must be the same

    Scenario Outline: Registration is refused when <reason>
      When I fill in the registration form with password "<password>" and repeat "<repeat>"
      And I submit the registration form
      Then I should see the message "<message>"

      Examples:
        | reason                    | password    | repeat      | message                |
        | the last digit is wrong   | Welcome@123 | Welcome@124 | Passwords do not match |
        | the first letter is small | Welcome@123 | welcome@123 | Passwords do not match |
        | one letter is missing     | Welcome@123 | Welcome@12  | Passwords do not match |

  Rule: An email address can be used only once

    Scenario: The email address is already registered
      When I fill in the registration form with the email "demo@example.com"
      And I submit the registration form
      Then I should see the message "User already exists"

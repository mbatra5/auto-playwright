Feature: Device - Example Application Tests

  @device @smoke @critical
  Scenario: Mobile user can navigate to home page
    Given I am on the "home" page
    Then I should see "Welcome"
    And The page title should be "Home"

  @device @regression
  Scenario: Mobile user can access menu
    Given I am on the "home" page
    When I click on "Menu"
    Then I should see "Navigation"

  @device @visual
  Scenario: Mobile header displays correctly
    Given I am on the "home" page
    Then I should see "Logo"


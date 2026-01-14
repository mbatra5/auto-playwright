Feature: Desktop - Example Application Tests

  @desktop @smoke @critical
  Scenario: User can navigate to home page
    Given I am on the "home" page
    Then I should see "Welcome"
    And The page title should be "Home"

  @desktop @regression
  Scenario: User can search for content
    Given I am on the "home" page
    When I search for "products"
    Then I should see "Search Results"

  @desktop @visual
  Scenario: Header displays correctly
    Given I am on the "home" page
    Then I should see "Logo"
    And I should see "Navigation"


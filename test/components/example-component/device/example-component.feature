Feature: Device - Example Component

  @componentDevice @critical @visual
  Scenario: Component displays on mobile
    Given I am on the component "defaultButton" page
    And Captured all component styles displayed in the "Mobile Default Button"
    
    Given I am on the component "primaryButton" page
    And Captured all component styles displayed in the "Mobile Primary Button"

  @componentDevice @functional @normal
  Scenario: Component tap interaction on mobile
    Given I am on the component "primaryButton" page
    When I click on primary button
    Then User should navigate to URL "buttonUrl"


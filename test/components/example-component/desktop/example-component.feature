Feature: Desktop - Example Component

  @componentDesktop @critical @visual
  Scenario: Component displays all variations
    Given I am on the component "defaultButton" page
    And Captured all component styles displayed in the "Default Button Variations"
    
    Given I am on the component "primaryButton" page
    And Captured all component styles displayed in the "Primary Button"

  @componentDesktop @functional @normal
  Scenario: Component hover functionality
    Given I am on the component "primaryButton" page
    When I hover on primary button
    Then The primary button should display the hover state

  @componentDesktop @functional @critical
  Scenario: Component click interaction
    Given I am on the component "primaryButton" page
    When I click on primary button
    Then User should navigate to URL "buttonUrl"


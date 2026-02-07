Feature: Example Component - DataLayer Analytics

  @analytics @exampleComponent @inViewport @critical
  Scenario: Verify content_in_viewport event when component is visible
    Given I am on the "example-component" analytics "defaultPage" page
    Then the dataLayer should contain expected "content_in_viewport" event

  @analytics @exampleComponent @ctaClick @actionCompletion @critical
  Scenario: Verify content_cta_click and action_completion events on component interaction
    Given I am on the "example-component" analytics "defaultPage" page
    When I enter a valid email in the component
    And I check the consent checkbox
    And I click the submit button
    Then the dataLayer should contain expected "content_cta_click" event
    Then the dataLayer should contain expected "action_completion" event

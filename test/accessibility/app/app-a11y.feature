Feature: Application Accessibility Tests

  @critical @accessibility @wcag-aa
  Scenario Outline: Application Page WCAG AA Compliance "<page>"
    Given I am on the application "<page>" page for accessibility check
    Then The page should have <violations> WCAG AA violations

    Examples:
      | page     | violations |
      | home     | 0          |
      | login    | 0          |
      | contact  | 0          |
      | about    | 0          |
      | products | 0          |


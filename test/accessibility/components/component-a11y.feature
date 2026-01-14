Feature: Component Accessibility Tests

  @critical @accessibility @wcag-aa @wcag_component
  Scenario Outline: Component WCAG AA Compliance "<component>.<variant>"
    Given I am on the component "<component>" "<variant>" page for accessibility check
    Then The component should have <violations> WCAG AA violations

    Examples:
      | component        | variant   | violations |
      | exampleComponent | default   | 0          |
      | exampleComponent | primary   | 0          |
      | exampleComponent | secondary | 0          |


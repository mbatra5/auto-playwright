import { Locator, Page } from "@playwright/test";

/**
 * TEMPLATE: Example Component Page Object
 * 
 * This demonstrates the Page Object pattern for component testing.
 * 
 * Customize this file by:
 * 1. Rename class to match your component (e.g., ButtonComponent, CardComponent)
 * 2. Update locators to match your component's structure
 * 3. Add component-specific interaction methods
 */

class ExampleComponent {
  page: Page;
  
  // Component locators
  primaryButton: Locator;
  secondaryButton: Locator;
  disabledButton: Locator;
  buttonIcon: Locator;
  
  // Locator strings (useful for Applitools region checks)
  primaryButtonLocator = ".btn-primary";
  secondaryButtonLocator = ".btn-secondary";

  constructor(page: Page) {
    this.page = page;
    this.primaryButton = page.locator(this.primaryButtonLocator);
    this.secondaryButton = page.locator(this.secondaryButtonLocator);
    this.disabledButton = page.locator(".btn-disabled");
    this.buttonIcon = page.locator(".btn-icon");
  }

  /**
   * Get button by variant
   * @param variant - Button variant (primary, secondary, etc.)
   */
  getButtonByVariant(variant: string): Locator {
    return this.page.locator(`.btn-${variant}`);
  }
}

export default ExampleComponent;


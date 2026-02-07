import { Locator, Page } from "@playwright/test";

class ExampleComponentAnalytics {
  page: Page;
  emailField: Locator;
  checkbox: Locator;
  submitButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailField = page.locator("input.ui-input-group-field");
    this.checkbox = page.locator("#input-checkbox");
    this.submitButton = page.locator("button.btn-standard-secondary");
  }
}

export default ExampleComponentAnalytics;

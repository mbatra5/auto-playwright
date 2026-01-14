import { Locator, Page } from "@playwright/test";

/**
 * TEMPLATE: Example Page Object
 * 
 * This is a template showing the Page Object Model pattern.
 * 
 * Customize this file by:
 * 1. Rename the class to match your page (e.g., HomePage, LoginPage)
 * 2. Update locators to match your application's selectors
 * 3. Add methods for page interactions
 * 4. Keep locators as class properties for reusability
 */

class ExamplePage {
  page: Page;
  
  // Define locators as class properties
  headerLogo: Locator;
  navigationMenu: Locator;
  searchButton: Locator;
  searchInput: Locator;
  submitButton: Locator;
  errorMessage: Locator;
  successMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    
    // Initialize locators
    this.headerLogo = page.locator(".header-logo");
    this.navigationMenu = page.locator("nav.main-menu");
    this.searchButton = page.locator("button[aria-label='Search']");
    this.searchInput = page.locator("input[type='search']");
    this.submitButton = page.locator("button[type='submit']");
    this.errorMessage = page.locator(".error-message");
    this.successMessage = page.locator(".success-message");
  }

  /**
   * Example method: Perform search
   * @param query - Search query string
   */
  async performSearch(query: string) {
    await this.searchButton.click();
    await this.searchInput.fill(query);
    await this.searchInput.press("Enter");
  }

  /**
   * Example method: Navigate to section
   * @param sectionName - Name of the section to navigate to
   */
  async navigateToSection(sectionName: string) {
    await this.navigationMenu.locator(`a:has-text("${sectionName}")`).click();
  }
}

export default ExamplePage;


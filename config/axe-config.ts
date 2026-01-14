import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";

/**
 * AxeTest - WCAG Accessibility Testing Utility
 *
 * Provides methods to check WCAG AA and AAA compliance using axe-core.
 * Supports full page scans, targeted element checks, and exclusion patterns.
 */
export class AxeTest {
  private page: Page;

  // WCAG 2.0, 2.1, and 2.2 AA compliance tags
  readonly WCAG_AA_TAGS = [
    "wcag2a",
    "wcag2aa",
    "wcag21a",
    "wcag21aa",
    "wcag22a",
    "wcag22aa",
  ];

  // WCAG 2.0, 2.1, and 2.2 AAA compliance tags (includes AA)
  readonly WCAG_AAA_TAGS = [
    "wcag2a",
    "wcag2aa",
    "wcag2aaa",
    "wcag21a",
    "wcag21aa",
    "wcag21aaa",
    "wcag22a",
    "wcag22aa",
    "wcag22aaa",
  ];

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Check full page for WCAG AA compliance
   * @returns AxeResults with violations, passes, and incomplete checks
   */
  async checkAAGuidelines() {
    return new AxeBuilder({ page: this.page })
      .withTags(this.WCAG_AA_TAGS)
      .analyze();
  }

  /**
   * Check full page for WCAG AAA compliance (highest standard)
   * @returns AxeResults with violations, passes, and incomplete checks
   */
  async checkAAAGuidelines() {
    return new AxeBuilder({ page: this.page })
      .withTags(this.WCAG_AAA_TAGS)
      .analyze();
  }

  /**
   * Check specific element for WCAG AA compliance
   * @param selector - CSS selector for the element to check
   * @returns AxeResults for the specified element
   */
  async checkAAGuidelinesOnElement(selector: string) {
    return new AxeBuilder({ page: this.page })
      .include(selector)
      .withTags(this.WCAG_AA_TAGS)
      .analyze();
  }

  /**
   * Check multiple elements for WCAG AA compliance
   * @param selectors - Array of CSS selectors to include
   * @returns AxeResults for all specified elements
   */
  async checkAAGuidelinesOnElements(selectors: string[]) {
    let axeBuilder = new AxeBuilder({ page: this.page });
    selectors.forEach((selector) => (axeBuilder = axeBuilder.include(selector)));
    return axeBuilder.withTags(this.WCAG_AA_TAGS).analyze();
  }

  /**
   * Check page for WCAG AA compliance, excluding a specific element
   * @param selector - CSS selector for the element to exclude
   * @returns AxeResults excluding the specified element
   */
  async checkAAGuidelinesExcludingElement(selector: string) {
    return new AxeBuilder({ page: this.page })
      .exclude(selector)
      .withTags(this.WCAG_AA_TAGS)
      .analyze();
  }

  /**
   * Check page for WCAG AA compliance, excluding multiple elements
   * @param selectors - Array of CSS selectors to exclude
   * @returns AxeResults excluding all specified elements
   */
  async checkAAGuidelinesExcludingElements(selectors: string[]) {
    let axeBuilder = new AxeBuilder({ page: this.page });
    selectors.forEach((selector) => (axeBuilder = axeBuilder.exclude(selector)));
    return axeBuilder.withTags(this.WCAG_AA_TAGS).analyze();
  }

  /**
   * Check specific element for WCAG AAA compliance
   * @param selector - CSS selector for the element to check
   * @returns AxeResults for the specified element
   */
  async checkAAAGuidelinesOnElement(selector: string) {
    return new AxeBuilder({ page: this.page })
      .include(selector)
      .withTags(this.WCAG_AAA_TAGS)
      .analyze();
  }

  /**
   * Disable specific accessibility rules for edge cases
   * @param rules - Array of rule IDs to disable
   * @returns AxeBuilder instance for chaining
   */
  async checkAAGuidelinesDisablingRules(rules: string[]) {
    return new AxeBuilder({ page: this.page })
      .withTags(this.WCAG_AA_TAGS)
      .disableRules(rules)
      .analyze();
  }
}

export { expect } from "@playwright/test";

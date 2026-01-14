import { Given, When, Then, Before } from "../../../config/fixture";
import { getBaseUrl } from "../../../utils/env-util";
import { AxeTest } from "../../../config/axe-config";

const pageUrl = JSON.parse(JSON.stringify(require("../../app/test-data/pageUrl.json")));

let axeTestInstance: AxeTest;

/**
 * Accessibility Test Step Definitions for Application
 * 
 * These steps test WCAG compliance for full application pages.
 */

Before(async function () {
  axeTestInstance = new AxeTest(this.page);
});

Given(
  "I am on the application {string} page for accessibility check",
  async function (pageId: string) {
    await this.page.goto(getBaseUrl() + pageUrl[pageId]);
    // Wait for page to be fully loaded
    await this.page.waitForLoadState("networkidle");
  }
);

Then(
  "The page should have {int} WCAG AA violations",
  async function (expectedViolations: number) {
    const results = await axeTestInstance.checkAAGuidelines();
    
    // Log violations if any
    if (results.violations.length > 0) {
      console.log("WCAG AA Violations found:");
      results.violations.forEach((violation) => {
        console.log(`- ${violation.id}: ${violation.description}`);
        console.log(`  Impact: ${violation.impact}`);
        console.log(`  Help: ${violation.helpUrl}`);
      });
    }
    
    this.expect(results.violations).toHaveLength(expectedViolations);
  }
);

Then(
  "The page should have {int} WCAG AAA violations",
  async function (expectedViolations: number) {
    const results = await axeTestInstance.checkAAAGuidelines();
    
    if (results.violations.length > 0) {
      console.log("WCAG AAA Violations found:");
      results.violations.forEach((violation) => {
        console.log(`- ${violation.id}: ${violation.description}`);
      });
    }
    
    this.expect(results.violations).toHaveLength(expectedViolations);
  }
);


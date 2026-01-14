import { Given, When, Then, Before } from "../../../config/fixture";
import { getBaseUrl } from "../../../utils/env-util";
import { AxeTest } from "../../../config/axe-config";

const componentUrls = JSON.parse(JSON.stringify(require("./component-urls.json")));

let axeTestInstance: AxeTest;

/**
 * Accessibility Test Step Definitions for Components
 * 
 * These steps test WCAG compliance for isolated components.
 */

Before(async function () {
  axeTestInstance = new AxeTest(this.page);
});

Given(
  "I am on the component {string} {string} page for accessibility check",
  async function (component: string, variant: string) {
    const url = getBaseUrl() + componentUrls[component][variant];
    await this.page.goto(url);
    // Wait for component to be fully rendered
    await this.page.waitForLoadState("networkidle");
  }
);

Then(
  "The component should have {int} WCAG AA violations",
  async function (expectedViolations: number) {
    const results = await axeTestInstance.checkAAGuidelines();
    
    // Log violations if any
    if (results.violations.length > 0) {
      console.log("WCAG AA Violations found:");
      results.violations.forEach((violation) => {
        console.log(`- ${violation.id}: ${violation.description}`);
        console.log(`  Impact: ${violation.impact}`);
        console.log(`  Help: ${violation.helpUrl}`);
        console.log(`  Affected nodes: ${violation.nodes.length}`);
      });
    }
    
    this.expect(results.violations).toHaveLength(expectedViolations);
  }
);

Then(
  "The component should have {int} WCAG AAA violations",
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


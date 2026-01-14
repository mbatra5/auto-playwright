import { expect } from "@playwright/test";
import { Given, When, Then, Before } from "../../../config/fixture";
import { getBaseUrl } from "../../../utils/env-util";
import ExamplePage from "../page-objects/example-page";
import { setAllureMetadata } from "../../../utils/allure-util";

const pageUrl = JSON.parse(JSON.stringify(require("../test-data/pageUrl.json")));

let examplePage: ExamplePage;

/**
 * TEMPLATE: Example Step Definitions
 * 
 * This file demonstrates the BDD step definition pattern.
 * 
 * Customize this file by:
 * 1. Update step definitions to match your feature files
 * 2. Implement the actual test logic
 * 3. Use page objects for interactions
 * 4. Add assertions using expect()
 */

Before(async function ({ world, $testInfo }) {
  examplePage = new ExamplePage(world.page);
  await setAllureMetadata($testInfo);
});

/**
 * Navigation Steps
 */
Given("I am on the {string} page", async function (pageId: string) {
  const url = getBaseUrl() + pageUrl[pageId];
  console.log("Navigating to:", url);
  await this.page.goto(url);
});

Given("I navigate to {string}", async function (url: string) {
  await this.page.goto(url);
});

/**
 * Interaction Steps
 */
When("I click on {string}", async function (elementText: string) {
  await this.page.locator(`text=${elementText}`).click();
});

When("I fill {string} with {string}", async function (fieldName: string, value: string) {
  await this.page.locator(`[name="${fieldName}"]`).fill(value);
});

When("I search for {string}", async function (query: string) {
  await examplePage.performSearch(query);
});

/**
 * Assertion Steps
 */
Then("I should see {string}", async function (text: string) {
  await expect(this.page.locator(`text=${text}`)).toBeVisible();
});

Then("I should be on {string} page", async function (pageId: string) {
  const expectedUrl = getBaseUrl() + pageUrl[pageId];
  await expect(this.page).toHaveURL(expectedUrl);
});

Then("The page title should be {string}", async function (title: string) {
  await expect(this.page).toHaveTitle(title);
});


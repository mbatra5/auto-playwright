import { Given, When, Then, Before } from "../../../config/fixture";
import { getBaseUrl } from "../../../utils/env-util";
import { ApplitoolsCommand } from "../../../utils/applitools-command";
import ExampleComponent from "./example-component-pageobject";

const pageUrl = JSON.parse(JSON.stringify(require("./example-component.json")));

let applitools: ApplitoolsCommand;
let exampleComponent: ExampleComponent;

/**
 * TEMPLATE: Common Step Definitions for Component
 * 
 * This file contains step definitions shared across desktop and device tests.
 * 
 * Customize this file by:
 * 1. Update step definitions to match your component's behavior
 * 2. Add visual testing steps using Applitools
 * 3. Add functional testing steps
 */

Before(async function () {
  exampleComponent = new ExampleComponent(this.page);
  applitools = new ApplitoolsCommand(this.page, this.eyes, this.testInfo);
});

/**
 * Navigation Steps
 */
Given("I am on the component {string} page", async function (pageName: string) {
  await this.page.goto(getBaseUrl() + pageUrl[pageName]);
});

/**
 * Visual Testing Steps (Applitools)
 */
When(
  "Captured all component styles displayed in the {string}",
  async function (screenshotName: string) {
    await applitools.takefullpagescreenshot(screenshotName);
  },
);

/**
 * Interaction Steps
 */
When("I hover on primary button", async function () {
  await exampleComponent.primaryButton.hover();
});

When("I click on primary button", async function () {
  await this.expect(exampleComponent.primaryButton).toHaveAttribute(
    "href",
    pageUrl.buttonUrl,
  );
  await exampleComponent.primaryButton.click();
});

/**
 * Assertion Steps
 */
Then(
  "The primary button should display the hover state",
  async function () {
    await this.expect(exampleComponent.primaryButton).toHaveCSS(
      "background-color",
      "rgb(0, 123, 255)",
    );
  },
);

Then("User should navigate to URL {string}", async function (url: string) {
  await this.expect(this.page).toHaveURL(pageUrl[url]);
});


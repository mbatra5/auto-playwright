import { When, Before } from "../../../../config/fixture";
import ExampleComponentAnalytics from "./example-component-pageobject.js";

let componentPage: ExampleComponentAnalytics;
let testData: any;

Before(async function () {
  componentPage = new ExampleComponentAnalytics(this.page);
  testData = require("./example-component.json");
});

When("I enter a valid email in the component", async function () {
  await componentPage.emailField.fill(testData.validEmail);
  await this.page.waitForTimeout(500);
});

When("I check the consent checkbox", async function () {
  await componentPage.checkbox.check();
  await this.page.waitForTimeout(500);
});

When("I click the submit button", async function () {
  await componentPage.submitButton.click();
  await this.page.waitForTimeout(2000);
});

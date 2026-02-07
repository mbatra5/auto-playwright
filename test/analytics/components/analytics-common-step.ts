import { Given, Then, Before } from "../../../config/fixture";
import { getBaseUrl } from "../../../utils/env-util";
import { DataLayerUtils } from "../../../utils/datalayer-util";
import { AnalyticsLogger } from "../../../utils/analytics-logger";

let dataLayerUtils: DataLayerUtils;
let currentTestData: any;

Before(async function () {
  dataLayerUtils = new DataLayerUtils(this.page);
});

/**
 * Generic navigation step for all analytics components
 * Loads and caches testData for use in Then step
 */
Given(
  "I am on the {string} analytics {string} page",
  async function (component: string, variant: string) {
    currentTestData = require(`./${component}/${component}.json`);
    const url = getBaseUrl() + currentTestData[variant];
    console.log(`Navigating to: ${url}`);
    await this.page.goto(url, { waitUntil: "networkidle" });
    await this.page.waitForTimeout(1500);
  },
);

/**
 * Generic verification step - uses cached testData from Given step
 * Clears dataLayer after assertion to support multiple sequential validations
 */
Then(
  "the dataLayer should contain expected {string} event",
  async function (eventType: string) {
    const expected = currentTestData[eventType];
    const actual = await dataLayerUtils.findDataLayerEvent(expected.event);

    // Log to console + Allure report
    await AnalyticsLogger.logDataLayerEvent(eventType, actual, expected);

    this.expect(actual, `Event "${expected.event}" not found`).toBeDefined();
    this.expect(actual).toMatchObject(expected);

    // Clear dataLayer for next assertion
    await dataLayerUtils.clearDataLayer();
  },
);

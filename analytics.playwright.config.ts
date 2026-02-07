import { EyesFixture } from "@applitools/eyes-playwright/fixture";
import { defineConfig } from "@playwright/test";
import { defineBddConfig } from "playwright-bdd";
import {
  getAnalyticsTestDirConfig,
  getAnalyticsWorkersCount,
} from "./utils/analytics-testdir";
import applitoolsConfig from "./config/applitools-config";
import * as os from "node:os";

const testDirConfig = getAnalyticsTestDirConfig();

export default defineConfig<EyesFixture>({
  testDir: defineBddConfig(testDirConfig),
  fullyParallel: true,
  workers: getAnalyticsWorkersCount(),
  reporter: [
    ["list"],
    ["html", { open: "never" }],
    [
      "allure-playwright",
      {
        detail: true,
        suiteTitle: true,
        environmentInfo: {
          os_platform: os.platform(),
          os_release: os.release(),
          os_version: os.version(),
          node_version: process.version,
          test_type: "Analytics_DataLayer",
        },
        categories: [
          {
            name: "DataLayer Mismatch",
            messageRegex: ".*DataLayer.*",
          },
          {
            name: "Page NotFound",
            messageRegex: "Error:.*",
          },
          {
            name: "Timeout errors",
            messageRegex: ".*timeout.*",
          },
        ],
      },
    ],
  ],
  timeout: 60 * 1000,

  expect: {
    timeout: 30 * 1000,
  },

  use: {
    eyesConfig: {
      ...applitoolsConfig,
      testName: (testInfo) => `${testInfo.title}`,
    },
    headless: process.env.CI ? true : false,
    screenshot: "only-on-failure",
    video: "off",
    trace: "off",
    storageState: "utils/cookies.json",
    actionTimeout: 15 * 1000,
  },

  projects: [
    {
      name: "Analytics_DataLayer",
      use: {
        browserName: "chromium",
        viewport: { width: 1920, height: 1080 },
      },
    },
  ],
});

import { EyesFixture } from "@applitools/eyes-playwright/fixture";
import { defineConfig, devices } from "@playwright/test";
import { defineBddConfig } from "playwright-bdd";
import {
  getAccessibilityTestDirConfig,
  getAccessibilityWorkersCount,
} from "./utils/accessibility-testdir";
import applitoolsConfig from "./config/applitools-config";
import * as os from "node:os";

const testDirConfig = getAccessibilityTestDirConfig();
const executionType = testDirConfig.executionType;
const testName = testDirConfig.testName || "Accessibility";

export default defineConfig<EyesFixture>({
  testDir: defineBddConfig(testDirConfig),
  fullyParallel: true,
  workers: getAccessibilityWorkersCount(),
  reporter: [
    ["list"], // Console output
    ["html", { open: "never" }], // Playwright HTML reporter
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
          test_type: testName,
          execution_type: executionType,
        },
        categories: [
          {
            name: "Critical Violations",
            messageRegex: ".*critical.*",
          },
          {
            name: "Serious Violations",
            messageRegex: ".*serious.*",
          },
          {
            name: "Moderate Violations",
            messageRegex: ".*moderate.*",
          },
          {
            name: "Minor Violations",
            messageRegex: ".*minor.*",
          },
          {
            name: "WCAG Violations",
            messageRegex: ".*violation.*",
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
  timeout: 120 * 1000,

  expect: {
    timeout: 30 * 1000,
  },

  use: {
    eyesConfig: {
      ...applitoolsConfig,
      testName: (testInfo) => `${testInfo.title}`,
    },
    headless: process.env.CI ? true : false,
    screenshot: "off",
    video: "off",
    trace: "off",
    storageState: "utils/cookies.json",
    actionTimeout: 15 * 1000,
  },

  projects: [
    {
      name: "desktop",
      use: {
        browserName: "chromium",
        viewport: { width: 1920, height: 1080 },
        launchOptions: {
          args: [
            "--allow-external-pages",
            "--allow-running-insecure-content",
            "--ignore-certificate-errors",
            "--disable-web-security",
          ],
        },
      },
    },
    {
      name: "device",
      use: { ...devices["Pixel 7"] },
    },
  ],
});


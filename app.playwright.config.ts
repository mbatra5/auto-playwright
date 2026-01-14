import { EyesFixture } from "@applitools/eyes-playwright/fixture";
import { defineConfig, devices } from "@playwright/test";
import { defineBddConfig } from "playwright-bdd";
import { getAppTestDirConfig, getWorkersCount } from "./utils/app-testdir";
import ReturnBrowsers from "./utils/applitools-browser-config";
import AppName from "./utils/applitools-app-name";
import BatchSetup from "./utils/applitools-batch-setup";
import applitoolsConfig from "./config/applitools-config";
import * as os from "node:os";

const browsersInfo = new ReturnBrowsers();

const testDirConfig = getAppTestDirConfig();
const executionType = testDirConfig.executionType;
const testName = testDirConfig.testName || "";

export default defineConfig<EyesFixture>({
  testDir: defineBddConfig(testDirConfig),
  fullyParallel: false,
  workers: getWorkersCount(),
  reporter: [
    ["@applitools/eyes-playwright/reporter", { open: "never" }],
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
        },
        categories: [
          {
            name: "Page NotFound",
            messageRegex: "Error:.*",
          },
          {
            name: "Internal Server Error",
            messageRegex: ".*Internal Server Error.*",
          },
          {
            name: "Timeout errors",
            messageRegex: ".*timeout.*",
          },
          {
            name: "Accessibility",
            messageRegex: ".*accessibility.*",
          },
        ],
      },
    ],
  ],
  timeout: 300 * 1000,

  expect: {
    timeout: 60 * 1000,
  },

  use: {
    eyesConfig: {
      ...applitoolsConfig,
      testName: (testInfo) => `${testInfo.title}`,
      appName: AppName.setInfo(testName, executionType),
      batch: BatchSetup.setBatchInfo(),
      browsersInfo:
        browsersInfo.getBrowsersByType(executionType) ||
        browsersInfo.getBrowsersByType("chrome"),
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
      name: "chrome",
      use: { browserName: "chromium", viewport: { width: 1920, height: 1080 } },
    },

    {
      name: "firefox",
      use: { browserName: "firefox" },
    },

    {
      name: "safari",
      use: { browserName: "webkit" },
    },

    {
      name: "iPad",
      use: { ...devices["iPad Mini"] },
    },
    {
      name: "iPhone",
      use: { ...devices["iPhone 15 Pro Max"], ignoreHTTPSErrors: true },
    },
  ],
});


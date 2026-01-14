import { EyesFixture } from "@applitools/eyes-playwright/fixture";
import { defineConfig, devices } from "@playwright/test";
import { defineBddConfig } from "playwright-bdd";
import { getTestDirConfig, getWorkersCount } from "./utils/component-testdir";
import ReturnBrowsers from "./utils/applitools-browser-config";
import AppName from "./utils/applitools-app-name";
import BatchSetup from "./utils/applitools-batch-setup";
import applitoolsConfig from "./config/applitools-config";
import * as os from "node:os";

const browsersInfo = new ReturnBrowsers();

const testDirConfig = getTestDirConfig();
const executionType = testDirConfig.executionType;
const testName = testDirConfig.testName || "";

// Build reporters array conditionally
const isApplitoolsDisabled = process.env.APPLITOOLS_IS_DISABLED === 'true';

const reporters: any[] = [
['list'], // Console output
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
];

// Conditionally add the appropriate HTML reporter
if (isApplitoolsDisabled) {
console.log('📊 Applitools disabled - using standard Playwright HTML reporter');
reporters.push(['html', { open: 'never' }]);
} else {
console.log('👁️  Applitools enabled - using Applitools reporter');
reporters.push(["@applitools/eyes-playwright/reporter", { open: "never" }]);
}

export default defineConfig<EyesFixture>({
testDir: defineBddConfig(testDirConfig),
fullyParallel: false,
workers: getWorkersCount(),

reporter: reporters,

timeout: 300 * 1000,

expect: {
  timeout: 30 * 1000,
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
  actionTimeout: 15 * 1000,

  headless: process.env.CI ? true : false,
  screenshot: "only-on-failure",
  video: "off",
  trace: "off",
  storageState: "utils/cookies.json",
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


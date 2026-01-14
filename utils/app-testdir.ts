/**
 * App Test Directory Configuration
 * 
 * This utility dynamically configures test directories and paths for application E2E testing
 * based on the TEST_TYPE environment variable.
 * 
 * Supported TEST_TYPE values:
 * - Chrome_App_Visual: Chrome-specific app visual tests
 * - Desktop_App_Visual: Desktop (all browsers) app visual tests
 * - Device_App_Visual: Mobile device app visual tests
 */

export const getAppTestDirConfig = () => {
  const testType = process.env.TEST_TYPE?.trim();

  let features: string[] = [];
  let steps: string[] = [];
  const featuresRoot = "./test/app/features/";
  let executionType = "chrome";
  let testName = "App Visual Tests";
  let outputDir = ".features-gen";

  if (testType) {
    if (testType === "Chrome_App_Visual") {
      executionType = "chrome";
      testName = "Chrome App Visual";
      features = ["./test/app/features/desktop/**/*.feature"];
      steps = [
        "./test/app/step-definitions/**/*.ts",
        "./test/app/page-objects/**/*.ts",
        "./config/fixture.ts",
      ];
      outputDir = ".features-gen-desktop";
    } else if (testType === "Desktop_App_Visual") {
      executionType = "desktop";
      testName = "Desktop App Visual";
      features = ["./test/app/features/desktop/**/*.feature"];
      steps = [
        "./test/app/step-definitions/**/*.ts",
        "./test/app/page-objects/**/*.ts",
        "./config/fixture.ts",
      ];
      outputDir = ".features-gen-desktop";
    } else if (testType === "Device_App_Visual") {
      executionType = "device";
      testName = "Device App Visual";
      features = ["./test/app/features/device/**/*.feature"];
      steps = [
        "./test/app/step-definitions/**/*.ts",
        "./test/app/page-objects/**/*.ts",
        "./config/fixture.ts",
      ];
      outputDir = ".features-gen-device";
    } else {
      console.error(`Invalid TEST_TYPE: '${testType}'. Must be Chrome_App_Visual, Desktop_App_Visual, or Device_App_Visual.`);
      throw new Error(`Invalid TEST_TYPE: '${testType}'.`);
    }
  } else {
    // Default behavior when no testType is provided
    features = ["./test/app/features/**/*.feature"];
    steps = [
      "./test/app/step-definitions/**/*.ts",
      "./test/app/page-objects/**/*.ts",
      "./config/fixture.ts",
    ];
  }

  console.log("App Test Config - Execution Type:", executionType);
  console.log("App Test Config - Output Directory:", outputDir);

  return {
    features,
    steps,
    featuresRoot,
    executionType,
    testName,
    outputDir,
  };
};

export const getWorkersCount = () => {
  // Read workers count from environment variable or default to 5
  const workersCount = process.env.WORKERS
    ? parseInt(process.env.WORKERS)
    : process.env.CI
      ? 5
      : 5;
  return workersCount;
};


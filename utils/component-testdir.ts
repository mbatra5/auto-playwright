/**
 * Component Test Directory Configuration
 * 
 * This utility dynamically configures test directories and paths for component testing
 * based on the TEST_TYPE and RUNTESTON environment variables.
 * 
 * Supported TEST_TYPE values:
 * - Desktop_Component_Visual: Desktop component visual tests
 * - Device_Component_Visual: Mobile device component visual tests
 * - Chrome_Visual: Chrome-specific component visual tests
 * 
 * Supported RUNTESTON values (for custom runs):
 * - desktop: Run desktop tests
 * - device: Run device tests
 * - chrome: Run chrome-specific tests
 */

export const getTestDirConfig = () => {
  const testType = process.env.TEST_TYPE?.trim();
  const runTest = process.env.RUNTESTON?.trim();

  let features: string[] = [];
  let steps: string[] = [];
  let featuresRoot = "./test/components/";
  let executionType = "all";
  let testName = "all";
  let outputDir = ".features-gen";

  if (testType) {
    if (testType === "Device_Component_Visual") {
      executionType = "device";
      testName = testType;
      features = ["./test/components/**/device/**/*.feature"];
      steps = [
        "./test/components/**/device/**/*.ts",
        "./test/components/**/*.ts",
        "./config/fixture.ts",
      ];
      outputDir = ".features-gen-device";
    } else if (testType === "Desktop_Component_Visual") {
      executionType = "desktop";
      testName = testType;
      features = ["./test/components/**/desktop/**/*.feature"];
      steps = [
        "./test/components/**/desktop/**/*.ts",
        "./test/components/**/*.ts",
        "./config/fixture.ts",
      ];
      outputDir = ".features-gen-desktop";
    } else if (testType === "Chrome_Visual") {
      executionType = "chrome";
      testName = testType;
      features = ["./test/components/**/desktop/**/*.feature"];
      steps = [
        "./test/components/**/desktop/**/*.ts",
        "./test/components/**/*.ts",
        "./config/fixture.ts",
      ];
      outputDir = ".features-gen-desktop";
    } else {
      console.error(`Invalid test type: '${testType}'.`);
      throw new Error(`Invalid test type: '${testType}'.`);
    }
  } else if (runTest) {
    // Custom runs based on RUNTESTON environment variable
    features = ["./test/components/**/*.feature"]; // Load all features

    if (runTest === "desktop") {
      executionType = "desktop";
      testName = "Desktop_Env";
      features = ["./test/components/**/desktop/**/*.feature"];
      steps = ["./test/components/**/*.ts", "./config/fixture.ts"];
      outputDir = ".features-gen-desktop";
    } else if (runTest === "chrome") {
      executionType = "chrome";
      testName = "Chrome";
      features = ["./test/components/**/desktop/**/*.feature"];
      steps = ["./test/components/**/*.ts", "./config/fixture.ts"];
      outputDir = ".features-gen-desktop";
    } else if (runTest === "device") {
      executionType = "device";
      testName = "Device_Env";
      features = ["./test/components/**/device/**/*.feature"];
      steps = ["./test/components/**/*.ts", "./config/fixture.ts"];
      outputDir = ".features-gen-device";
    } else {
      console.error(
        `Invalid RUNTESTON value: '${runTest}'. Must be 'desktop', 'device', or 'chrome'.`,
      );
      throw new Error(
        `Invalid RUNTESTON value: '${runTest}'. Must be 'desktop', 'device', or 'chrome'.`,
      );
    }
  } else {
    // Default behavior when no testType or RUNTESTON is provided
    features = ["./test/components/**/*.feature"];
    steps = ["./test/components/**/*.ts", "./config/fixture.ts"];
  }

  console.log("Component Test Config - Execution Type:", executionType);
  console.log("Component Test Config - Output Directory:", outputDir);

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


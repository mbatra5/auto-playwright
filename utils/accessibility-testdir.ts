/**
 * Accessibility Test Directory Configuration
 * 
 * This utility dynamically configures test directories and paths for WCAG accessibility testing
 * based on the TEST_TYPE environment variable.
 * 
 * Supported TEST_TYPE values:
 * - A11y_Desktop_App: Desktop app accessibility tests
 * - A11y_Device_App: Mobile device app accessibility tests
 * - A11y_Desktop_Component: Desktop component accessibility tests
 * - A11y_Device_Component: Mobile device component accessibility tests
 */

export const getAccessibilityTestDirConfig = () => {
  const testType = process.env.TEST_TYPE?.trim();

  let features: string[] = [];
  let steps: string[] = [];
  let featuresRoot = "./test/accessibility/";
  let executionType = "desktop";
  let testName = "Accessibility";
  let outputDir = ".features-gen";

  if (testType) {
    if (testType === "A11y_Desktop_App") {
      executionType = "desktop";
      testName = "A11y Desktop App";
      features = ["./test/accessibility/app/**/*.feature"];
      steps = [
        "./test/accessibility/app/**/*.ts",
        "./config/fixture.ts",
      ];
      outputDir = ".features-gen-a11y-desktop";
    } else if (testType === "A11y_Device_App") {
      executionType = "device";
      testName = "A11y Device App";
      features = ["./test/accessibility/app/**/*.feature"];
      steps = [
        "./test/accessibility/app/**/*.ts",
        "./config/fixture.ts",
      ];
      outputDir = ".features-gen-a11y-device";
    } else if (testType === "A11y_Desktop_Component") {
      executionType = "desktop";
      testName = "A11y Desktop Component";
      features = ["./test/accessibility/components/**/*.feature"];
      steps = [
        "./test/accessibility/components/**/*.ts",
        "./config/fixture.ts",
      ];
      outputDir = ".features-gen-a11y-desktop";
    } else if (testType === "A11y_Device_Component") {
      executionType = "device";
      testName = "A11y Device Component";
      features = ["./test/accessibility/components/**/*.feature"];
      steps = [
        "./test/accessibility/components/**/*.ts",
        "./config/fixture.ts",
      ];
      outputDir = ".features-gen-a11y-device";
    } else {
      console.error(
        `Invalid TEST_TYPE: '${testType}'. Must be A11y_Desktop_App, A11y_Device_App, A11y_Desktop_Component, or A11y_Device_Component.`
      );
      throw new Error(`Invalid TEST_TYPE: '${testType}'.`);
    }
  } else {
    // Default behavior when no testType is provided
    features = ["./test/accessibility/**/*.feature"];
    steps = [
      "./test/accessibility/**/*.ts",
      "./config/fixture.ts",
    ];
  }

  console.log("Accessibility Test Config - Execution Type:", executionType);
  console.log("Accessibility Test Config - Output Directory:", outputDir);

  return {
    features,
    steps,
    featuresRoot,
    executionType,
    testName,
    outputDir,
  };
};

export const getAccessibilityWorkersCount = () => {
  // Read workers count from environment variable or default to 5
  const workersCount = process.env.WORKERS
    ? parseInt(process.env.WORKERS)
    : process.env.CI
      ? 5
      : 5;
  return workersCount;
};


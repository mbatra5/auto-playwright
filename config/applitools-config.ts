/**
 * Applitools Eyes Configuration
 * 
 * This file contains the base configuration for Applitools Eyes visual testing.
 * Control Applitools behavior via APPLITOOLS_IS_DISABLED environment variable.
 */

export default {
  // Server URL for Applitools Eyes
  serverUrl: process.env.APPLITOOLS_SERVER_URL || "https://eyes.applitools.com",
  
  // API Key - set via environment variable
  apiKey: process.env.APPLITOOLS_API_KEY,
  
  // Match level: Strict, Content, Layout, Exact
  // matchLevel: "Strict",
  
  // Fail tests on visual differences
  // failTestsOnDiff: false,
  
  // Save diffs
  saveDiffs: true,
  
  // Browser configuration is set per test via browsersInfo
  // Batch configuration is set via batch-setup utility
  
  // Timeout for visual checks (milliseconds)
  matchTimeout: 0,
  
  // Enable visual grid for cross-browser testing
  // isDisabled: process.env.APPLITOOLS_IS_DISABLED === "true",
};

